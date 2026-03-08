import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import useFetch from '@/hooks/useFetch';
import { addTodo } from '@/supabase/supabase';

const Home = () => {
  const [newTodo, setNewTodo] = useState('');
  const { callFunction, data, isLoading, isError, setData } = useFetch();

  const handleSubmit = async () => {
    await callFunction(async () => await addTodo(newTodo));
  };

  useEffect(() => {
    if (data) {
      Toast.show({
        type: 'success',
        text1: 'Hello',
        text2: 'You todo add successfully 👋',
      });
      setData(false);
      setNewTodo('');
    }
  }, [data, setData]);

  /////////////////////////////////////////////
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="p-4 flex-1 bg-bg relative">
        <Text className="pr-1 my-2 text-xl text-gray-300 font-uDog">
          Todo List
        </Text>
        <View>
          <TextInput
            className="bg-secondary rounded-lg mb-4 border-regular border px-2"
            onChangeText={(text) => setNewTodo(text)}
            value={newTodo}
          />
        </View>
        <TouchableOpacity
          onPress={handleSubmit}
          className="bg-regular p-3 rounded-lg"
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size={'small'} color={'#fff'} />
          ) : (
            <Text className="text-center font-rbMedium">Add Todo</Text>
          )}
        </TouchableOpacity>
        <View className="absolute -top-15 left-5 items-center right-0">
          <Toast />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default Home;
