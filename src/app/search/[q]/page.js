import SearchPageClient from "./SearchPageClient";

const SearchPage = async ({params}) => {
    const {q} = await params;
    return (
        <SearchPageClient query={q}/>
    )
}

export default SearchPage;