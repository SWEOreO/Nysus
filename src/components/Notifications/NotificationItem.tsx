import React from 'react';
import styled from 'styled-components';
import { formatDistanceToNow } from 'date-fns';
import { Database, Json } from '@/types/supabase';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

const NotificationWrapper = styled.div<{ $read: boolean }>`
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: ${props => props.$read ? 'transparent' : 'rgba(59, 130, 246, 0.1)'};
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

const NotificationHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 8px;
`;

const NotificationContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const Title = styled.div`
  font-weight: 500;
  text-align: left;
  color: rgba(255, 255, 255, 0.9);
`;

const Message = styled.div`
  color: rgba(255, 255, 255, 0.7);
  text-align: left;
  font-size: 14px;
`;

const Timestamp = styled.span`
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
  white-space: nowrap;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: #3b82f6;
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
  display: block;
  margin-left: auto;
  
  &:hover {
    text-decoration: underline;
  }
`;

interface Props {
  notification: Database['public']['Tables']['notifications']['Row'];
  onClick: () => void;
  refetch: () => Promise<void>;
  onMessageClick?: (chatId: string) => void;
}

interface MessageNotificationPayload {
  [key: string]: Json | undefined;
  chat_id?: string;
  sender_name?: string;
  sender_id?: string;
  sender_email?: string;
}

const isMessagePayload = (payload: Json | null): payload is MessageNotificationPayload => {
  return payload !== null && typeof payload === 'object' && 'sender_name' in payload;
};

const NotificationItem: React.FC<Props> = ({ notification, onClick, refetch, onMessageClick }) => {
  const supabase = createClient();
  const router = useRouter();

  const toggleRead = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ read: !notification.read })
        .eq('id', notification.id);

      if (error) throw error;
      
      await refetch();
    } catch (error) {
      console.error('Error updating notification:', error);
    }
  };

  const handleClick = () => {
    if (notification.type === 'message_received' && isMessagePayload(notification.payload)) {
      const chatId = notification.payload.chat_id;
      if (chatId) {
        if (onMessageClick) {
          onMessageClick(chatId);
        } else {
          router.push(`/app/messages?chatId=${chatId}`);
        }
      }
    } else {
      onClick();
    }
  };

  const renderMessage = () => {
    if (notification.type === 'message_received' && isMessagePayload(notification.payload)) {
      const senderName = notification.payload.sender_name || 'Someone';
      return (
        <NotificationContent>
          <Title>{senderName} sent you a message</Title>
          <Message>&ldquo;{notification.message}&rdquo;</Message>
        </NotificationContent>
      );
    }
    
    return (
      <NotificationContent>
        <Title>{notification.title}</Title>
        <Message>{notification.message}</Message>
      </NotificationContent>
    );
  };

  return (
    <NotificationWrapper $read={notification.read} onClick={handleClick}>
      <NotificationHeader>
        {renderMessage()}
        <Timestamp>
          {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
        </Timestamp>
      </NotificationHeader>
      <ActionButton onClick={toggleRead}>
        {notification.read ? 'Mark as unread' : 'Mark as read'}
      </ActionButton>
    </NotificationWrapper>
  );
};

export default NotificationItem; 