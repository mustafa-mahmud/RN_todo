import useFetch from '@/hooks/useFetch';
import { fetchSingleTodo, updateTodo } from '@/supabase/supabase';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  TextInput,
} from 'react-native';

const Details = () => {
  const [idStore, setIdStore] = useState<string | string[]>('');
  const [getData, setGetData] = useState<null | number | [] | boolean | any>(
    null,
  );
  const { index, id } = useLocalSearchParams();
  const [isActiveInput, setisActiveInput] = useState(false);
  const [newText, setNewText] = useState('');

  const { callFunction, data: signleData, isLoading } = useFetch();

  const handleIsCompleted = async (type: string, data: string | boolean) => {
    if (type === 'due' && data === false) return;
    if (type === 'done' && data === true) return;
    else {
      const params = {
        type: 'isCompleted',
        value: !signleData?.isCompleted,
      };

      callFunction(() => updateTodo(params, idStore)).then(() =>
        callFunction(() => fetchSingleTodo(idStore)),
      );
    }
  };

  const textHandler = (oldText: string) => {
    setisActiveInput(false);

    if (newText && oldText !== newText) {
      const params = {
        type: 'name',
        value: newText,
      };

      callFunction(() => updateTodo(params, idStore)).then(() =>
        callFunction(() => fetchSingleTodo(idStore)),
      );
    }
  };

  useEffect(() => {
    const getData = async () => {
      await callFunction(() => fetchSingleTodo(idStore));
    };

    getData();
  }, [callFunction, idStore]);

  useEffect(() => {
    setIdStore(id);
    setGetData(signleData);
  }, [signleData, id]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setIdStore('');
        setGetData([]);
      };
    }, []),
  );
  ///////////////////////////////////////////////////
  if (!idStore)
    return (
      <View className="flex-1 bg-regular p-4 items-center justify-center">
        <Text className="text-2xl font-uDog">
          No data here, please click on List then choose todo
        </Text>
      </View>
    );

  return (
    <ScrollView className="flex-1 bg-regular">
      <View className="flex-1 p-4">
        {isLoading ? (
          <ActivityIndicator size={'large'} color={'#000'} />
        ) : (
          <View>
            <Text className="font-rbBold text-[16px]">
              Index: <Text className="font-uDog text-[15px]">{index}</Text>
            </Text>
            <View className="mt-4">
              <Text className="border-b-orange-100 border-b font-rbBold text-[16px]">
                Details:{' '}
              </Text>
              <TouchableOpacity
                delayLongPress={1000}
                onLongPress={() => {
                  setisActiveInput(true);
                  setNewText(getData?.name);
                }}
                className=""
              >
                {isActiveInput ? (
                  <TextInput
                    value={newText}
                    multiline
                    style={{
                      minHeight: 35,
                      maxHeight: 200,
                    }}
                    className="border p-0 py-1 px-2 flex-shrink font-uDog"
                    onChangeText={(e) => setNewText(e)}
                    onBlur={() => textHandler(signleData?.name)}
                  />
                ) : (
                  <Text className="text-justify mt-2 font-uDog text-[15px]">
                    {getData?.name}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
            <View className="flex-row justify-between my-3 items-center">
              <Text className="font-rbBold text-[16px]">Status: </Text>
              <TouchableOpacity
                onPress={() =>
                  handleIsCompleted('done', signleData?.isCompleted)
                }
                style={{
                  backgroundColor: `${signleData?.isCompleted ? '#EB4C4C' : '#FFA6A6'}`,
                }}
                className="p-2 rounded-lg"
              >
                <Text
                  style={{
                    color: `${signleData?.isCompleted ? '#ffffff' : '#000'}`,
                  }}
                  className="px-4 text-center text-[12px] font-rbRegular"
                >
                  Done
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleIsCompleted('due', signleData?.isCompleted)
                }
                style={{
                  backgroundColor: `${signleData?.isCompleted ? '#FFA6A6' : '#EB4C4C'}`,
                }}
                className="p-2 rounded-lg"
              >
                <Text
                  style={{
                    color: `${signleData?.isCompleted ? '#000' : '#fff'}`,
                  }}
                  className="px-4 text-center text-[12px] font-rbRegular"
                >
                  Due
                </Text>
              </TouchableOpacity>
            </View>
            <Text className="font-rbBold text-[16px]">
              Created At:{' '}
              <Text className="font-uDog text-[15px]">
                {signleData?.created_at}
              </Text>
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default Details;
