import { supabase } from '@/supabase/config';

const addTodo = async (newTodo: string) => {
  const params = {
    name: newTodo,
    isCompleted: false,
  };

  try {
    const { data, error } = await supabase
      .from('Todo List')
      .insert(params)
      .single();

    if (error) {
      throw new Error(`Error to add data in supabase`);
    } else {
      return true;
    }
  } catch (error) {
    console.log(error);
  }
};

const fetchTodo = async () => {
  try {
    const { data, error } = await supabase
      .from('Todo List')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      throw new Error(`Error to fetch data in supabase`);
    } else {
      console.log(data);

      return data;
    }
  } catch (error) {
    console.log(error);
  }
};

const fetchSingleTodo = async (id: number | string | any) => {
  try {
    const { data, error } = await supabase
      .from('Todo List')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(`Error to fetch data in supabase`);
    } else {
      console.log(data);
      const customDate = new Date(data.created_at).toDateString();

      return { ...data, created_at: customDate };
    }
  } catch (error) {
    console.log(error);
  }
};

const updateTodo = async (
  params: { type: string; value: boolean | string | string[] },
  id: string | number | string[],
) => {
  try {
    const { data, error } = await supabase
      .from('Todo List')
      .update({
        [params.type]: params.value,
      })
      .eq('id', id);

    if (error) {
      console.log(error);
    } else {
      console.log(data);
      return data;
    }
  } catch (error) {
    console.log(error);
  }
};

const deleteTodo = async (id: number | string) => {
  try {
    const { error } = await supabase.from('Todo List').delete().eq('id', id);

    if (error) {
      console.log(error);
    } else {
      return true;
    }
  } catch (error) {
    console.log(error);
  }
};

export { addTodo, fetchTodo, fetchSingleTodo, updateTodo, deleteTodo };
