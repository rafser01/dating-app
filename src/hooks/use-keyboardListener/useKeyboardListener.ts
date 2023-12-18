import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { Keyboard } from 'react-native';
import { setBottomMargin } from '../../store/common/Keyboard.slice';

const useKeyboardListener = () => {
 const dispatch = useDispatch();

 useEffect(() => {
  const keyboardWillShow = (evt) => {
    dispatch(setBottomMargin(evt.endCoordinates.height));
  };

  const keyboardWillHide = () => {
    dispatch(setBottomMargin(0));
  };

  Keyboard.addListener('keyboardWillShow', keyboardWillShow);
  Keyboard.addListener('keyboardWillHide', keyboardWillHide);

  return () => {
    Keyboard.removeListener('keyboardWillShow', keyboardWillShow);
    Keyboard.removeListener('keyboardWillHide', keyboardWillHide);
  };
 }, [dispatch]);
};

export default useKeyboardListener;