import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

         const root = ReactDOM.createRoot(document.getElementById('root'))
         root.render(
            <React.StrictMode>
               <BrowserRouter>
                <App />
            </BrowserRouter>
            </React.StrictMode>
         )
          //</div>//state = {
    //         txt: '',
    //         city: 'sz',
    //         isChecked: false
    //     }

    // handForm=(e)=>{
    //     const target = e.target
    //     const value = target.type === 'checkbox'? target.checked : target.value
    //     const name = target.name
    //     this.setState({
    //                     [name] : value
    //                 })
    // }
    

//      state = {
//             comments:[
//                  {id:1,name:'rember',content:'im here'},
//                   {id:2,name:'jack',content:'im there'},
//                  {id:3,name:'roser',content:'im at home'}
//             ],
//             userName: '',
//             userContent: ''
//         }

//         renderList(){
//             return this.state.comments.length === 0
//                 ?  (<div className='no-comment'>  暂无评论</div>

//                 ) : (
//                       <ul>
//                  {
//                   this.state.comments.map(item=>(
//                        <li key={item.id}>
//                         <h3>评论人：{item.name}</h3>
//                         <p>评论内容：{item.content}</p>
//                     </li>
//                   ))
//                    }
//                 </ul>
//                 )
//         }
//         handForm=(e)=>{
//             const { name,value } = e.target
//             this.setState({
//                 [name]:value
//             })
//         }

//         addComent=()=>{
//                     const { userName,userContent,comments } = this.state
//             if(userName.trim() === '' || userContent.trim() === ''){
//                 alert('请输入姓名和发表内容')
//                 return
//             }
    
            
//             const newConment = [
//                 {
//                 id: Math.random(),
//                 name: userName,
//                 content: userContent
//                 },
//                 ...comments
//             ]
//             this.setState({
//                 comments: newConment,
//                 userName: '',
//                 userContent: ''
//             })
//         }
//     render(){
//         const {userName,userContent} = this.state
//         return(
//             <div className='app'>
//                 <div>
//                 <input type='text' className='user' placeholder='请输入评论人' value={userName} name='userName'
//                  onChange={this.handForm}></input>
//                 <br></br>
//                 <textarea className='content' 
//                           cols={30} 
//                           rows={10} 
//                           placeholder='请输入评论内容'
//                           value={userContent}
//                           name='userContent'
//                           onChange={this.handForm}
//                           ></textarea>
//                 <br></br>
//                 <button onClick={this.addComent}>发表评论</button>
             
//                 </div>
                
//                 {this.renderList()}
//                 {/* {this.state.comments.length === 0
//                 ?  (<div className='no-comment'>  暂无评论</div>

//                 ) : (
//                       <ul>
//                  {
//                   this.state.comments.map(item=>(
//                        <li key={item.id}>
//                         <h3>评论人：{item.name}</h3>
//                         <p>评论内容：{item.content}</p>
//                     </li>
//                   ))
//                    }
//                 </ul>
//                 )} */}

               
                


//                 </div>
//         )
//     }
// }



// class App extends React.Component{
//     handClick(){
//         console.log("单机被出发了")
//     }
//     render(){
//         return(
//            <button onClick={this.handClick}>click me</button>
//         )
//     }
// } 