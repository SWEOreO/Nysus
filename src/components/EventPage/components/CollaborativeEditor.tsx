"use client";

import {
  TiptapCollabProvider,
  TiptapCollabProviderWebsocket,
  WebSocketStatus,
} from "@hocuspocus/provider";
import { useEffect, useRef, useState } from "react";
import EditorComponent from "./Editor";

export default function CollaborativeEditorComponent(props: {
  documentName: string;
}) {
  const [status, setStatus] = useState(WebSocketStatus.Disconnected);

  const provider = useRef<TiptapCollabProvider>();
  const providerSocket = useRef<TiptapCollabProviderWebsocket>();

  useEffect(() => {
    providerSocket.current = new TiptapCollabProviderWebsocket({
      appId: process.env.NEXT_PUBLIC_TIPTAP_APP_ID,
    });

    provider.current = new TiptapCollabProvider({
      websocketProvider: providerSocket.current,
      name: props.documentName,
      token: process.env.NEXT_PUBLIC_TIPTAP_JWT_TOKEN,
      onStatus(data) {
        setStatus(data.status);
      },
    });
  }, [props.documentName]);

  return (
    <div>
      <p>Status: {status}</p>
      {provider.current && (
        <EditorComponent document={provider.current.document}></EditorComponent>
      )}
    </div>
  );
}
