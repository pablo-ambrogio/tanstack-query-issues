import { useQuery } from "@tanstack/react-query";
import { getLabels } from "../actions";
import { GithubLabel } from "../interfaces";

export const useLabels = () => {
  const labelsQuery = useQuery({
    queryKey: ["labels"],
    queryFn: getLabels,
    staleTime: 1000 * 60 * 60, // 1 hora de stale time

    // placeholderData: [
    //   {
    //     id: 71502270,
    //     node_id: "MDU6TGFiZWw3MTUwMjI3MA==",
    //     url: "https://api.github.com/repos/react/react/labels/Component:%20Build%20Infrastructure",
    //     name: "Component: Build Infrastructure",
    //     color: "f9d0c4",
    //     default: false,
    //     description: null,
    //     archived_at: null,
    //     archived_by: null,
    //   } satisfies GithubLabel,
    // ],
    // initialData: [
    //     {
    //         id: 71502270,
    //         node_id: "MDU6TGFiZWw3MTUwMjI3MA==",
    //         url: "https://api.github.com/repos/react/react/labels/Component:%20Build%20Infrastructure",
    //         name: "Component: Build Infrastructure",
    //         color: "f9d0c4",
    //         default: false,
    //         description: null,
    //         archived_at: null,
    //         archived_by: null,
    //     } satisfies GithubLabel,
    // ]
  });

  return {
    labelsQuery,
  };
};
