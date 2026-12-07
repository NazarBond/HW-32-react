import PropTypes from 'prop-types';
import { ContactItem } from '../ContactItem/ContactItem';
import { List, EmptyMessage } from './ContactList.styled';

export const ContactList = ({ contacts }) => {
  if (contacts.length === 0) {
    return <EmptyMessage>Контактів не знайдено.</EmptyMessage>;
  }

  return (
    <List>
      {contacts.map(({ id, name, number }) => (
        <ContactItem key={id} id={id} name={name} number={number} />
      ))}
    </List>
  );
};

ContactList.propTypes = {
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      number: PropTypes.string.isRequired,
    })
  ).isRequired,
};
