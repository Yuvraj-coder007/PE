export default function Wrapper({title,children} ){
   return (
      <div className="Wrapper">
         <h2>{title}</h2>
         {children}
      </div>
   );
}