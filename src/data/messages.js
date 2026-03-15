export const contacts = [
  { id: 2, name: 'Sarah Jenkins', role: 'Expert Farmer', avatar: 'https://i.pravatar.cc/150?u=2', lastMessage: 'The soil tests look good.', timestamp: '10:30 AM', unread: 2 },
  { id: 3, name: 'AgriCorp Dealership', role: 'Dealer', avatar: 'https://i.pravatar.cc/150?u=3', lastMessage: 'Can you deliver the wheat by Friday?', timestamp: 'Yesterday', unread: 0 },
  { id: 4, name: 'Mike Thompson', role: 'Worker', avatar: 'https://i.pravatar.cc/150?u=4', lastMessage: 'I will start the shift tomorrow.', timestamp: 'Yesterday', unread: 0 },
  { id: 6, name: 'Robert Smith', role: 'Expert', avatar: 'https://i.pravatar.cc/150?u=6', lastMessage: 'Use a 10-10-10 fertilizer.', timestamp: 'Monday', unread: 0 },
];

export const chatHistories = {
  2: [
    { id: 1, senderId: 1, text: 'Hi Sarah, did you get a chance to look at the soil tests from field 4?', timestamp: '10:15 AM' },
    { id: 2, senderId: 2, text: 'Yes, I just reviewed them.', timestamp: '10:25 AM' },
    { id: 3, senderId: 2, text: 'The soil tests look good. Nitrogen levels are optimal.', timestamp: '10:30 AM' },
  ],
  3: [
    { id: 1, senderId: 3, text: 'Hello John, we saw your wheat listing on the marketplace.', timestamp: 'Mar 10, 2:00 PM' },
    { id: 2, senderId: 1, text: 'Yes, it is still available.', timestamp: 'Mar 10, 2:15 PM' },
    { id: 3, senderId: 3, text: 'Can you deliver the wheat by Friday?', timestamp: 'Yesterday' },
  ],
};
