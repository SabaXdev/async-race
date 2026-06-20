import { useEffect } from 'react';
import type { FormEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/store';
import {
  createCar,
  updateCar,
  setSelectedCarId,
  setCreateName,
  setCreateColor,
  setEditName,
  setEditColor,
  selectSelectedCarId,
  selectCars,
  selectCreateName,
  selectCreateColor,
  selectEditName,
  selectEditColor,
} from '../../store/garage.slice';
import { MAX_CAR_NAME_LENGTH, MIN_CAR_NAME_LENGTH } from '../../constants/api.constants';
import { generateRandomColor } from '../../utils/random.utils';

export function CarForm() {
  const dispatch = useAppDispatch();
  const selectedCarId = useAppSelector(selectSelectedCarId);
  const cars = useAppSelector(selectCars);
  const selectedCar = cars.find((c) => c.id === selectedCarId) ?? null;

  const createName = useAppSelector(selectCreateName);
  const createColor = useAppSelector(selectCreateColor);
  const editName = useAppSelector(selectEditName);
  const editColor = useAppSelector(selectEditColor);

  useEffect(() => {
    if (selectedCar) {
      dispatch(setEditName(selectedCar.name));
      dispatch(setEditColor(selectedCar.color));
    }
  }, [dispatch, selectedCar]);

  const isCreateValid =
    createName.trim().length >= MIN_CAR_NAME_LENGTH &&
    createName.trim().length <= MAX_CAR_NAME_LENGTH;

  const isEditValid =
    selectedCar != null &&
    editName.trim().length >= MIN_CAR_NAME_LENGTH &&
    editName.trim().length <= MAX_CAR_NAME_LENGTH;

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!isCreateValid) return;
    void dispatch(createCar({ name: createName.trim(), color: createColor }));
    dispatch(setCreateName(''));
    dispatch(setCreateColor(generateRandomColor()));
  };

  const handleUpdate = (e: FormEvent) => {
    e.preventDefault();
    if (!isEditValid || !selectedCar) return;
    void dispatch(
      updateCar({ id: selectedCar.id, dto: { name: editName.trim(), color: editColor } }),
    );
    dispatch(setSelectedCarId(null));
  };

  return (
    <div className="car-form">
      <form className="car-form__row" onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Car name"
          value={createName}
          onChange={(e) => dispatch(setCreateName(e.target.value))}
          maxLength={MAX_CAR_NAME_LENGTH}
          aria-label="New car name"
        />
        <input
          type="color"
          value={createColor}
          onChange={(e) => dispatch(setCreateColor(e.target.value))}
          aria-label="New car color"
        />
        <button type="submit" className="btn btn--primary" disabled={!isCreateValid}>
          Create
        </button>
      </form>

      <form className="car-form__row" onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Select a car to edit"
          value={editName}
          onChange={(e) => dispatch(setEditName(e.target.value))}
          disabled={selectedCar == null}
          maxLength={MAX_CAR_NAME_LENGTH}
          aria-label="Edit car name"
        />
        <input
          type="color"
          value={editColor}
          onChange={(e) => dispatch(setEditColor(e.target.value))}
          disabled={selectedCar == null}
          aria-label="Edit car color"
        />
        <button type="submit" className="btn btn--primary" disabled={!isEditValid}>
          Update
        </button>
      </form>
    </div>
  );
}
