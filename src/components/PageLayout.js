import NavigationCard from "./NavigationCard";
import PostCard from "./postCard";
import FormCard from "./postFormCard";

export default function PageLayout({children, hideNavigation}) {

  let rightColumnClass = ''
  if(hideNavigation){
    rightColumnClass += "w-full"
  }else{
    rightColumnClass += "mx-4 md:mx-0 md:w-3/4"
  }


    return (
        <div className = "md:flex mt-4 max-w-6xl mx-auto gap-6 mb-20 md:mb-0" > 
        {
          !hideNavigation && (
            <div className="fixed md:static w-full bottom-0 md:w-1/4 -mb-5"> 
              <NavigationCard/>
            </div>
          )
        }
      
      <div className= {rightColumnClass}>           {/* grow is used when you want a component to take all the space  */}
       {children}
      </div>
    </div>
    );
}