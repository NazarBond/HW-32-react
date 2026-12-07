import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contactsSlice';
import { Form, Label, Input, SubmitButton } from './ContactForm.styled';

export const ContactForm = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');

  const dispatch = useDispatch();
  const contacts = useSelector(state => state.contacts.contacts);

  const handleChange = event => {
    const { name: fieldName, value } = event.target;
    if (fieldName === 'name') {
      setName(value);
    } else if (fieldName === 'number') {
      setNumber(value);
    }
  };

  const handleSubmit = event => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedNumber = number.trim();

    if (!trimmedName || !trimmedNumber) {
      return;
    }

    const isDuplicate = contacts.some(
      contact => contact.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      window.alert(`${trimmedName} вже є у списку контактів.`);
      return;
    }

    dispatch(addContact({ name: trimmedName, number: trimmedNumber }));
    setName('');
    setNumber('');
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Label>
        Ім&apos;я
        <Input
          type="text"
          name="name"
          value={name}
          onChange={handleChange}
          pattern="^[a-zA-Zа-яА-ЯіІїЇєЄґҐ]+(([' \-][a-zA-Zа-яА-ЯіІїЇєЄґҐ ])?[a-zA-Zа-яА-ЯіІїЇєЄґҐ]*)*$"
          title="Ім'я може містити лише літери, апостроф, тире та пробіли."
          required
        />
      </Label>

      <Label>
        Номер телефону
        <Input
          type="tel"
          name="number"
          value={number}
          onChange={handleChange}
          pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
          title="Номер телефону має складатися з цифр і може містити пробіли, тире, круглі дужки та починатися з +"
          required
        />
      </Label>

      <SubmitButton type="submit">Додати контакт</SubmitButton>
    </Form>
  );
};
