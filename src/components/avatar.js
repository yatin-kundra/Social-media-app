export default function Avatar({size})
{
  let width = 'w-12';
  let height = 'h-12';

  if(size === "big")
  {
    width = 'w-36';
    height = 'h-36';
    
  }
    return (
        
      <div className={`${width} ${height} rounded-full overflow-hidden`}>
        <img
            src="https://images.mubicdn.net/images/cast_member/29165/cache-165826-1471651888/image-w856.jpg?size=800x"
            className="w-full h-full object-cover"
            alt="Profile"
        />
      </div>

       
    )
}