// export default function Project({
//   title,
//   img,
//   tech,
//   link,
//   repo,
//   shardIndex = 0,
//   total = 1,
//   children
// }) {
//   const icons = {
//     sass: 'fab fa-sass',
//     css: 'fab fa-css3-alt',
//     js: 'fab fa-js-square',
//     react: 'fab fa-react',
//     vue: 'fab fa-vuejs',
//     d3: 'far fa-chart-bar',
//     node: 'fab fa-node',
//   }

//   // 🔥 Radial positioning
//   const angle = (360 / total) * shardIndex
//   const radius = 160 // distance from impact center

//   const shard_style = {
//     transform: `
//       translate(-50%, -50%)
      
//     `
//   }

//   const shard_style = () =>{
//     const radian = (angle * Math.PI) / 180
//   };

  

//   return (
//     <div className={`project shard-${shardIndex}`} style={shard_style}>
//       <a className="project-link" href={link} target="_blank" rel="noreferrer">
//         <img src={img} alt={title} />
//       </a>

//       <div className="project-details">
//         <div className="project-tile">
//           <p className="icons">
//             {tech.split(' ').map(t => (
//               <i key={t} className={icons[t]} />
//             ))}
//           </p>
//           {title}
//         </div>

//         {children}

//         <div className="buttons">
//           {repo && (
//             <a href={repo} target="_blank" rel="noreferrer">
//               View Source
//             </a>
//           )}
//           <a href={link} target="_blank" rel="noreferrer">
//             Try it Live
//           </a>
//         </div>
//       </div>
//     </div>
//   )
// }
