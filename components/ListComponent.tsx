import { Ionicons } from '@expo/vector-icons';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import useFetch from '@/hooks/useFetch';
import { deleteTodo } from '@/supabase/supabase';

interface Params {
  items: {
    id: number;
    name: string;
    isCompleted: boolean;
  };
  index: number;
  refresh: (bool: boolean) => void;
}

const ListComponent = ({ items, index, refresh }: Params) => {
  const router = useRouter();
  const { callFunction } = useFetch();

  const handleDelte = (id: number) => {
    Alert.alert('Delete Item', 'Are you sure you want to delete?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        onPress: () => {
          callFunction(() => deleteTodo(id));
          refresh(true);
        },
      },
    ]);
  };
  ///////////////////////////////////////////////////
  return (
    <View className="mb-[1]">
      <View className="flex-row w-full">
        <View className="bg-['#BED4CB'] mr-[1] pr-1 p-1 justify-center">
          <Text className="font-rbRegular p-1">{index + 1}</Text>
        </View>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: './details/[id]',
              params: {
                index: index + 1,
                id: items.id,
              },
            })
          }
          className="bg-['#BED4CB'] flex-1 mr-[1] pr-1 p-1 justify-center"
        >
          <Text className="text-[13px] font-rbRegular" numberOfLines={1}>
            {items?.name}
          </Text>
        </TouchableOpacity>
        <View className="w-[45] bg-['#BED4CB'] mr-[1] pr-1 p-1 justify-center">
          <Text className="text-[13px] font-rbRegular flex-shrink text-center">
            {items.isCompleted ? 'Done' : 'Due'}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => handleDelte(items.id)}
          className="bg-['#BED4CB'] mr-[1] pr-1 p-1 justify-center"
        >
          <Ionicons name="trash" size={22} color={'#ff0000'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ListComponent;
