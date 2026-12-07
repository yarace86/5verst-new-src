import { useEffect, useState } from "react";

export const useDidMount = () => {
  const [didMount, setDidMount] = useState(false);

  useEffect(() => {
    if (!didMount) {
      setDidMount(true);
    }
  }, [didMount]);

  return didMount;
};
