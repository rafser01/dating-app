import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import tempCommentedElement from '../components/CommentedElement/tempCommentedElement';

export type SharedElementStackParamList = {
    TES: undefined;
};

const SharedElementNavigator = () => {
  const Stack = createNativeStackNavigator<SharedElementStackParamList>();
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TEST"
        component={tempCommentedElement}
        options={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      />
    </Stack.Navigator>
  );
};

export default SharedElementNavigator;