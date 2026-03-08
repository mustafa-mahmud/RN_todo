import { useState } from 'react';

const useFetch = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<null | boolean | [] | any>(false);
  const [isError, setIsError] = useState(null);

  const callFunction = async (func: Function) => {
    setIsLoading(true);

    try {
      const data = await func();

      setData(data);

      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      //@ts-ignore
      if (error instanceof Error) setIsError(error?.message);
    }
  };

  return { callFunction, data, isError, isLoading, setData };
};

export default useFetch;
