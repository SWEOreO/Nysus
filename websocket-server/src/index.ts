import { WebSocket, WebSocketServer } from 'ws'
import { IncomingMessage } from 'http'
import { createClient } from '@supabase/supabase-js'
import jwt from 'jsonwebtoken'

const SUPABASE_URL = process.env.SUPABASE_URL
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY
const WS_JWT_SECRET = process.env.WEBSOCKET_JWT_SECRET!

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Missing required environment variables: SUPABASE_URL and/or SUPABASE_SERVICE_KEY')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY)

interface BaseMessage {
  type: string
  noteId: string
}

interface JoinMessage extends BaseMessage {
  type: 'join'
}

interface ContentUpdateMessage extends BaseMessage {
  type: 'content_update'
  content: any
}

interface TitleUpdateMessage extends BaseMessage {
  type: 'title_update'
  title: string
}

type Message = JoinMessage | ContentUpdateMessage | TitleUpdateMessage

interface Client extends WebSocket {
  noteId?: string
  userId?: string
  readOnly?: boolean
}

interface TokenPayload {
  type?: 'share';
  noteId?: string;
  access?: 'view' | 'edit';
}

class CollabServer {
  private wss: WebSocketServer
  private noteClients: Map<string, Set<Client>> = new Map()
  private saveTimeouts: Map<string, NodeJS.Timeout> = new Map()
  private noteContents: Map<string, any> = new Map()

  constructor(port: number) {
    this.wss = new WebSocketServer({ port })
    this.init()
  }

  private init() {
    this.wss.on('connection', this.handleConnection.bind(this))
    console.log('WebSocket server started')
  }

  private async handleConnection(ws: Client, req: IncomingMessage) {
    const url = new URL(req.url!, `http://${req.headers.host}`)
    const token = url.searchParams.get('token')

    if (!token) {
      ws.close(1008, 'Token required')
      return
    }

    try {
      const payload = jwt.verify(token, WS_JWT_SECRET) as TokenPayload
      
      // Allow shared note access
      if (payload.type === 'share') {
        if (!payload.noteId || !payload.access) {
          throw new Error('Invalid share token')
        }
        ws.noteId = payload.noteId
        ws.readOnly = payload.access === 'view'
        console.log('Client authenticated via share link')
      } else {
        // Regular user authentication
        console.log('Client authenticated via user token')
      }
      
      
      ws.on('message', (data) => this.handleMessage(ws, data.toString()))
      ws.on('close', () => this.handleClose(ws))
    } catch (error) {
      console.error('Invalid token:', error)
      ws.close(1008, 'Invalid token')
    }
  }

  private async handleMessage(client: Client, rawData: string) {
    try {
      const message = JSON.parse(rawData) as Message
      
      // Prevent write operations for view-only clients
      if (client.readOnly && (message.type === 'content_update' || message.type === 'title_update')) {
        client.send(JSON.stringify({ 
          type: 'error', 
          message: 'Read-only access' 
        }))
        return
      }

      const { data: note } = await supabase
        .from('event_plan_notes')
        .select('id')
        .eq('id', message.noteId)
        .single()

      if (!note) {
        client.send(JSON.stringify({ 
          type: 'error', 
          message: 'Note not found' 
        }))
        return
      }

      switch (message.type) {
        case 'join':
          await this.handleJoin(client, message)
          break
        case 'content_update':
          await this.handleContentUpdate(client, message as ContentUpdateMessage)
          break
        case 'title_update':
          await this.handleTitleUpdate(client, message as TitleUpdateMessage)
          break
      }
    } catch (error) {
      console.error('Error handling message:', error)
    }
  }

  private async handleJoin(client: Client, message: JoinMessage) {
    const { noteId } = message
    client.noteId = noteId

    if (!this.noteClients.has(noteId)) {
      this.noteClients.set(noteId, new Set())
    }
    this.noteClients.get(noteId)!.add(client)

    if (!this.noteContents.has(noteId)) {
      const { data: note } = await supabase
        .from('event_plan_notes')
        .select('content, title')
        .eq('id', noteId)
        .single()

      if (note?.content) {
        this.noteContents.set(noteId, note.content)
        client.send(JSON.stringify({
          type: 'content_update',
          noteId,
          content: note.content
        }))
        client.send(JSON.stringify({
          type: 'title_update',
          noteId,
          title: note.title
        }))
      }
    } else {
      const content = this.noteContents.get(noteId)
      if (content) {
        client.send(JSON.stringify({
          type: 'content_update',
          noteId,
          content
        }))
        
        const { data: note } = await supabase
          .from('event_plan_notes')
          .select('title')
          .eq('id', noteId)
          .single()
          
        if (note) {
          client.send(JSON.stringify({
            type: 'title_update',
            noteId,
            title: note.title
          }))
        }
      }
    }
  }

  private async handleContentUpdate(client: Client, message: ContentUpdateMessage) {
    const { noteId, content } = message
    
    this.noteContents.set(noteId, content)

    const clients = this.noteClients.get(noteId)
    if (clients) {
      clients.forEach((c) => {
        if (c !== client && c.readyState === WebSocket.OPEN) {
          c.send(JSON.stringify(message))
        }
      })
    }

    if (this.saveTimeouts.has(noteId)) {
      clearTimeout(this.saveTimeouts.get(noteId)!)
    }

    this.saveTimeouts.set(
      noteId,
      setTimeout(async () => {
        await supabase
          .from('event_plan_notes')
          .update({ content })
          .eq('id', noteId)
        
        this.saveTimeouts.delete(noteId)
      }, 2000)
    )
  }

  private async handleTitleUpdate(client: Client, message: TitleUpdateMessage) {
    const { noteId, title } = message
    const clients = this.noteClients.get(noteId)

    // Broadcast to other clients
    if (clients) {
      clients.forEach((c) => {
        if (c !== client && c.readyState === WebSocket.OPEN) {
          c.send(JSON.stringify(message))
        }
      })
    }

    // Save to database immediately
    await supabase
      .from('event_plan_notes')
      .update({ title })
      .eq('id', noteId)
  }

  private handleClose(client: Client) {
    if (client.noteId) {
      const clients = this.noteClients.get(client.noteId)
      if (clients) {
        clients.delete(client)
        if (clients.size === 0) {
          this.noteClients.delete(client.noteId)
          this.noteContents.delete(client.noteId)
        }
      }
    }
  }
}

const PORT = parseInt(process.env.PORT || '8080')
new CollabServer(PORT)