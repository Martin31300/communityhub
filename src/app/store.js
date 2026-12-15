import { configureStore } from '@reduxjs/toolkit';
import auth from '../features/auth/authSlice';
import skills from '../features/skills/skillsSlice';
import contacts from '../features/contacts/contactsSlice';
import messages from '../features/messages/messagesSlice';
import payments from '../features/payments/paymentsSlice';
import events from '../features/events/eventsSlice';

export const store = configureStore({ reducer: { auth, skills, contacts, messages, payments, events } });
