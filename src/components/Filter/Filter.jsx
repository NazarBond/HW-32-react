import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../../redux/contactsSlice';
import { FilterWrapper, FilterLabel, FilterInput } from './Filter.styled';

export const Filter = () => {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.contacts.filter);

  const handleFilterChange = event => {
    dispatch(setFilter(event.target.value));
  };

  return (
    <FilterWrapper>
      <FilterLabel>
        Пошук контактів за ім&apos;ям
        <FilterInput
          type="text"
          value={filter}
          onChange={handleFilterChange}
          placeholder="Введіть ім'я..."
        />
      </FilterLabel>
    </FilterWrapper>
  );
};
