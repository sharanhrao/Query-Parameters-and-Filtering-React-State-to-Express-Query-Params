import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service";
import { useDebounce } from "../hooks/useDebounce";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";
import ThreadCard from "./ThreadCard";

function ThreadList() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const debouncedSearch = useDebounce(search.trim(), 300);

  const { data = [], isPending, isError, isFetching } = useQuery({
    queryKey: ["threads", { search: debouncedSearch, sort }],
    queryFn: ({ queryKey }) => getThreads(queryKey[1]),
    placeholderData: keepPreviousData
  });

  return (
    <section className="thread-section">
      <div className="controls">
        <SearchBar value={search} onChange={setSearch} />
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      {isError && (
        <div className="message error">
          Something went wrong while loading threads.
        </div>
      )}

      {isPending ? (
        <div className="message">Loading threads...</div>
      ) : data.length === 0 ? (
        <div className="message">
          No threads found for "{debouncedSearch}".
        </div>
      ) : (
        <div className={isFetching ? "thread-list refreshing" : "thread-list"}>
          {data.map((thread) => (
            <ThreadCard key={thread.id} thread={thread} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ThreadList;
