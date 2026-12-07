import { useSelector } from 'react-redux';
import { ContactForm } from './components/ContactForm/ContactForm';
import { Filter } from './components/Filter/Filter';
import { ContactList } from './components/ContactList/ContactList';
import { Container, MainTitle, SectionTitle } from './App.styled';

export const App = () => {
  const contacts = useSelector(state => state.contacts.contacts);
  const filter = useSelector(state => state.contacts.filter);

  const normalizedFilter = filter.toLowerCase().trim();
  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(normalizedFilter)
  );

  return (
    <Container>
      <MainTitle>Книга контактів</MainTitle>
      <ContactForm />

      <SectionTitle>Контакти</SectionTitle>
      <Filter />
      <ContactList contacts={visibleContacts} />
    </Container>
  );
};
