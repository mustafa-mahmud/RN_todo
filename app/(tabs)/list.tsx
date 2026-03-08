import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import ListComponent from '@/components/ListComponent';
import useFetch from '@/hooks/useFetch';
import { useCallback, useEffect, useState } from 'react';
import { fetchTodo } from '@/supabase/supabase';
import { useFocusEffect } from 'expo-router';

const List = () => {
  const [reFreshMe, setReFreshMe] = useState(false);
  const [list, setList] = useState([]);
  const { callFunction, data, isError, isLoading, setData } = useFetch();

  useEffect(() => {}, [reFreshMe]);

  useFocusEffect(
    useCallback(() => {
      const tempFunc = async () => {
        await callFunction(async () => await fetchTodo());
        setReFreshMe(false);
      };

      tempFunc();

      return () => {
        tempFunc();
        setData([]);
      };
    }, [reFreshMe]),
  );

  useEffect(() => {
    //@ts-ignore
    setList(data);
  }, [data]);

  ///////////////////////////////////////////////////
  return (
    <View className="flex-1 bg-bg p-4">
      {isLoading ? (
        <ActivityIndicator size={'large'} color={'#ffffff'} />
      ) : isError ? (
        <Text>Something wrong to fetch data 😟</Text>
      ) : (
        <FlatList
          data={list}
          renderItem={({ item, index }) => (
            <ListComponent refresh={setReFreshMe} items={item} index={index} />
          )}
        />
      )}
    </View>
  );
};

export default List;
