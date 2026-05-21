export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'typing';
  lastSeen?: string;
}

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  sent: boolean;
  type: 'text' | 'image' | 'video' | 'file';
  mediaUrl?: string;
  fileName?: string;
}

export interface Chat {
  id: string;
  user: User;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isGroup?: boolean;
  members?: User[];
  messages: Message[];
}

export interface Story {
  id: string;
  user: User;
  viewed: boolean;
  timestamp: string;
}

const avatars = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
];

export const currentUser: User = {
  id: 'me',
  name: 'You',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me',
  status: 'online',
};

export const mockChats: Chat[] = [
  {
    id: '1',
    user: { id: 'u1', name: 'Sarah Wilson', avatar: avatars[0], status: 'online' },
    lastMessage: 'Hey! Are you coming to the party tonight? 🎉',
    lastMessageTime: '2:34 PM',
    unreadCount: 3,
    messages: [
      { id: 'm1', text: 'Hi there!', timestamp: '2:30 PM', sent: false, type: 'text' },
      { id: 'm2', text: 'Hey Sarah! How are you?', timestamp: '2:31 PM', sent: true, type: 'text' },
      { id: 'm3', text: "I'm great! Thanks for asking 😊", timestamp: '2:32 PM', sent: false, type: 'text' },
      { id: 'm4', text: 'Hey! Are you coming to the party tonight? 🎉', timestamp: '2:34 PM', sent: false, type: 'text' },
    ],
  },
  {
    id: '2',
    user: { id: 'u2', name: 'John Doe', avatar: avatars[1], status: 'offline', lastSeen: '1 hour ago' },
    lastMessage: 'Sure, I will send the files tomorrow',
    lastMessageTime: '1:15 PM',
    unreadCount: 0,
    messages: [
      { id: 'm5', text: 'Can you send me the project files?', timestamp: '1:10 PM', sent: true, type: 'text' },
      { id: 'm6', text: 'Sure, I will send the files tomorrow', timestamp: '1:15 PM', sent: false, type: 'text' },
    ],
  },
  {
    id: '3',
    user: { id: 'u3', name: 'Alice Chen', avatar: avatars[2], status: 'online' },
    lastMessage: 'The design looks amazing! 🎨',
    lastMessageTime: '12:45 PM',
    unreadCount: 1,
    messages: [
      { id: 'm7', text: 'Check out the new design', timestamp: '12:40 PM', sent: true, type: 'text' },
      { id: 'm8', text: 'The design looks amazing! 🎨', timestamp: '12:45 PM', sent: false, type: 'text' },
    ],
  },
  {
    id: '4',
    isGroup: true,
    user: { id: 'g1', name: 'Project Team', avatar: avatars[3], status: 'online' },
    lastMessage: 'Bob: Meeting at 3 PM',
    lastMessageTime: '11:30 AM',
    unreadCount: 5,
    members: [
      { id: 'u3', name: 'Alice Chen', avatar: avatars[2], status: 'online' },
      { id: 'u4', name: 'Bob Martin', avatar: avatars[3], status: 'offline' },
      { id: 'u5', name: 'Emma Davis', avatar: avatars[4], status: 'online' },
    ],
    messages: [
      { id: 'm9', text: "Let's discuss the sprint", timestamp: '11:00 AM', sent: true, type: 'text' },
      { id: 'm10', text: 'Meeting at 3 PM', timestamp: '11:30 AM', sent: false, type: 'text' },
    ],
  },
  {
    id: '5',
    user: { id: 'u5', name: 'Emma Davis', avatar: avatars[4], status: 'typing' },
    lastMessage: 'Let me check and get back to you',
    lastMessageTime: '10:20 AM',
    unreadCount: 0,
    messages: [
      { id: 'm11', text: 'Do you have the report ready?', timestamp: '10:15 AM', sent: true, type: 'text' },
      { id: 'm12', text: 'Let me check and get back to you', timestamp: '10:20 AM', sent: false, type: 'text' },
    ],
  },
  {
    id: '6',
    user: { id: 'u6', name: 'Mike Johnson', avatar: avatars[5], status: 'offline', lastSeen: '3 hours ago' },
    lastMessage: 'Thanks for the help! 🙏',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    messages: [
      { id: 'm13', text: 'Thanks for the help! 🙏', timestamp: 'Yesterday', sent: false, type: 'text' },
    ],
  },
  {
    id: '7',
    user: { id: 'u7', name: 'Lisa Brown', avatar: avatars[6], status: 'online' },
    lastMessage: 'See you tomorrow! 👋',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    messages: [
      { id: 'm14', text: 'See you tomorrow! 👋', timestamp: 'Yesterday', sent: false, type: 'text' },
    ],
  },
];

export const mockStories: Story[] = [
  { id: 's1', user: { id: 'me', name: 'My Status', avatar: currentUser.avatar, status: 'online' }, viewed: true, timestamp: '2 hours ago' },
  { id: 's2', user: { id: 'u1', name: 'Sarah', avatar: avatars[0], status: 'online' }, viewed: false, timestamp: '30 min ago' },
  { id: 's3', user: { id: 'u3', name: 'Alice', avatar: avatars[2], status: 'online' }, viewed: false, timestamp: '1 hour ago' },
  { id: 's4', user: { id: 'u5', name: 'Emma', avatar: avatars[4], status: 'online' }, viewed: true, timestamp: '3 hours ago' },
  { id: 's5', user: { id: 'u7', name: 'Lisa', avatar: avatars[6], status: 'online' }, viewed: false, timestamp: '45 min ago' },
  { id: 's6', user: { id: 'u6', name: 'Mike', avatar: avatars[5], status: 'offline' }, viewed: true, timestamp: '5 hours ago' },
];

export interface CallRecord {
  id: string;
  user: User;
  type: 'voice' | 'video';
  direction: 'incoming' | 'outgoing' | 'missed';
  timestamp: string;
  duration?: string;
}

export const mockCallHistory: CallRecord[] = [
  { id: 'c1', user: { id: 'u1', name: 'Sarah Wilson', avatar: avatars[0], status: 'online' }, type: 'voice', direction: 'incoming', timestamp: 'Today, 2:15 PM', duration: '5:32' },
  { id: 'c2', user: { id: 'u2', name: 'John Doe', avatar: avatars[1], status: 'offline', lastSeen: '1 hour ago' }, type: 'video', direction: 'outgoing', timestamp: 'Today, 11:45 AM', duration: '12:08' },
  { id: 'c3', user: { id: 'u3', name: 'Alice Chen', avatar: avatars[2], status: 'online' }, type: 'voice', direction: 'missed', timestamp: 'Today, 9:30 AM' },
  { id: 'c4', user: { id: 'u5', name: 'Emma Davis', avatar: avatars[4], status: 'online' }, type: 'video', direction: 'outgoing', timestamp: 'Yesterday, 8:20 PM', duration: '45:11' },
  { id: 'c5', user: { id: 'u6', name: 'Mike Johnson', avatar: avatars[5], status: 'offline', lastSeen: '3 hours ago' }, type: 'voice', direction: 'incoming', timestamp: 'Yesterday, 3:45 PM', duration: '2:17' },
  { id: 'c6', user: { id: 'u1', name: 'Sarah Wilson', avatar: avatars[0], status: 'online' }, type: 'voice', direction: 'missed', timestamp: 'Yesterday, 1:10 PM' },
  { id: 'c7', user: { id: 'u7', name: 'Lisa Brown', avatar: avatars[6], status: 'online' }, type: 'video', direction: 'incoming', timestamp: 'Mar 17, 6:00 PM', duration: '18:44' },
  { id: 'c8', user: { id: 'u4', name: 'Bob Martin', avatar: avatars[3], status: 'offline' }, type: 'voice', direction: 'outgoing', timestamp: 'Mar 16, 10:30 AM', duration: '8:55' },
  { id: 'c9', user: { id: 'u3', name: 'Alice Chen', avatar: avatars[2], status: 'online' }, type: 'voice', direction: 'missed', timestamp: 'Mar 15, 4:20 PM' },
  { id: 'c10', user: { id: 'u2', name: 'John Doe', avatar: avatars[1], status: 'offline' }, type: 'video', direction: 'incoming', timestamp: 'Mar 14, 7:15 PM', duration: '22:30' },
];
