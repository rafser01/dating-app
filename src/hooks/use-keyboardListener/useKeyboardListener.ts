import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { Keyboard } from 'react-native';
import { setBottomMargin } from '../../store/common/keyboard/Keyboard.slice';

const useKeyboardListener = () => {
  const dispatch = useDispatch();
  const [keyboardVisible, setkeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardWillShow = (evt) => {
      dispatch(setBottomMargin(evt.endCoordinates.height));
      setkeyboardVisible(true);
    };

    const keyboardWillHide = () => {
      dispatch(setBottomMargin(0));
      setkeyboardVisible(false);
    };

    Keyboard.addListener('keyboardWillShow', keyboardWillShow);
    Keyboard.addListener('keyboardWillHide', keyboardWillHide);

    return () => {
      Keyboard.removeListener('keyboardWillShow', keyboardWillShow);
      Keyboard.removeListener('keyboardWillHide', keyboardWillHide);
    };
  }, [dispatch]);

  return { keyboardVisible };
};

export default useKeyboardListener;