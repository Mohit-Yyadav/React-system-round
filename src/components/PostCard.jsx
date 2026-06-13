import { RxCross2} from 'react-icons/rx';

const PostCard = ({post, onDelete}) =>{
    return(
        <div className="card">
            <button
            className="close-btn" 
            onClick={() => onDelete(post.id)}>
                <RxCross2 />
               
            </button>
             <h3>{post.title}</h3>
                <p>{post.body.substring((0,60))}...</p>
                <p className='date'>
                    Mon, 21 Dec 2020 14:57 GMT
                </p>
                <img src={`https://picsum.photos/300/150?random=${post.id}`} 
                alt= 'post' />
        </div>
    )
}

export default PostCard;
