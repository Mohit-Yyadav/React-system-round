import {useEffect , useState} from 'react';
import {useDispatch , useSelector} from 'react-redux';
import {fetchPosts , removePost} from '../features/posts/postsSlice';

import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';

const Home = () =>{
    const dispatch = useDispatch();
    const {visiblePosts } = useSelector((state) =>state.posts);

    const [currentPage ,setCurrentPage] = useState(1);

    const postsPerPage = 6;

    useEffect(() =>{
        dispatch(fetchPosts());

    },[]);

    const start = (currentPage - 1) * postsPerPage;

    const currentPosts =
    visiblePosts.slice(start,
        start + postsPerPage
    );

    const totalPages = Math.ceil(
        visiblePosts.length / postsPerPage
    );

    return (
        <>
        <div className="container">
        <div className = "grid">
            {currentPosts.map((post) =>(
                <PostCard
                key={post.id}
                post={post}
                onDelete={(id) =>
                    dispatch(removePost(id))
                }
                />
            ))}
        </div>
        <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        />

        </div>
        </>
    );
};

export default Home;