const cl=console.log;

const postform=document.getElementById('postform');
const userId=document.getElementById('userId');
const body=document.getElementById('body');
const title=document.getElementById('title');
const spinner=document.getElementById('spinner');
const addbtn=document.getElementById('addbtn');
const updbtn=document.getElementById('updbtn');


function snackbar(msg,icon){
    Swal.fire({
  text: msg,
  icon: icon,
  timer:1000
});
}
const BASE_URL='https://jsonplaceholder.typicode.com';

const POST_URL=`${BASE_URL}/posts`;
const postContainer=document.getElementById('postContainer');
let postArr;

//create
const createPostCards=(arr)=>{
    let result=``;
    for (let i=arr.length -1;i>=0;i--){
      result+=`<div class="col-md-4 mb-4" id="${arr[i].id}">
                <div class="card h-100">
                    <div class="card-header">
                          <h3>${arr[i].title}</h3>
                    </div>
                    <div class="card-body">
                        <p class="m-0">
                            ${arr[i].body}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button
                        onclick="onEdit(this)" class="btn btn-sm btn-outline-primary">Edit </button>
                        <button 
                        onclick="onRemove(this)" class="btn btn-sm btn-outline-danger">Remove</button>
                    </div>
                </div>
            </div>`
            postContainer.innerHTML=result;
    }
}
 
fetchBlogs()

function fetchBlogs(){
 spinner.classList.remove('d-none');


// 1 craete a instance of XMLHttpRequest
let xhr=new XMLHttpRequest()

// 2 configration
xhr.open("GET", POST_URL,true)

// 3 send request to server
xhr.send()

// 4 we get the responce form server(success or fail)
xhr.onload=function(){
      if(xhr.status >=200 && xhr.status <= 299){
        postArr=JSON.parse(xhr.response)
        createPostCards(postArr)
        spinner.classList.add('d-none')

      }else{
        cl(`something went wrong!!!`)
        spinner.classList.add('d-none')

      }
     
}
}


function onPostSubmit(eve){
     eve.preventDefault()
//Get POST-OBJ form form-control
let POST_OBJ={
    title:title.value,
    body:body.value,
    userId:userId.value
}
// cl(POST_OBJ);

//API call to send POST_OBJ to server Side
spinner.classList.remove('d-none');//spinner show 
let xhr= new XMLHttpRequest()

xhr.open("POST", POST_URL,true)

xhr.send(JSON.stringify(POST_OBJ))

//add
xhr.onload = function(){
    //we got the responce
    if(xhr.status>=200 && xhr.status<=299){
        
        postform.reset()
       let res = JSON.parse(xhr.response)
    let col=document.createElement('div')
    col.className='col-md-4' 
    col.id=res.id;
    col.innerHTML=`<div class="card h-100">
                    <div class="card-header">
                          <h3>${POST_OBJ.title}</h3>
                    </div>
                    <div class="card-body">
                        <p class="m-0">
                            ${POST_OBJ.body}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                       <button
                        onclick="onEdit(this)" 
                        class="btn btn-sm btn-outline-primary">Edit </button>
                        <button 
                        onclick="onRemove(this)" 
                        class="btn btn-sm btn-outline-danger">Remove</button></div>
                </div>`
                postContainer.prepend(col)
                snackbar(`Post added successfully!!!`,'success')
     spinner.classList.add('d-none');//spinner show
  }else{
    cl(`something went Wrong`)
    spinner.classList.add('d-none');//spinner show

  }
}

}
//edit
function onEdit(ele){
    let EDIT_ID=ele.closest('.col-md-4').id;
    localStorage.setItem('EDIT_ID',EDIT_ID)
    // cl(EDIT_ID);
    let EDIT_URL = `${BASE_URL}/posts/${EDIT_ID}`
    spinner.classList.remove('d-none')
    // cl(EDIT_OBJ);
    let xhr= new XMLHttpRequest()

    xhr.open('GET', EDIT_URL,true)

    xhr.send (null)

    xhr.onload=function(){
        if(xhr.status >=200 && xhr.status < 300){
            let POST_OBJ=JSON.parse(xhr.response)
            title.value=POST_OBJ.title;
            body.value=POST_OBJ.body;
            userId.value=POST_OBJ.userId;
            updbtn.classList.remove('d-none')
            addbtn.classList.add('d-none')
            spinner.classList.add('d-none')
        }
    }

}

//update
function onPostUpdate(){
    //Get UPDATE-obj(EDIT_ID)
    let UPDATE_ID=localStorage.getItem('EDIT_ID')

   let UPDATED_OBJ={
    title:title.value,
    body:body.value,
    userId:userId.value,
    id:UPDATE_ID
   }
    cl(UPDATED_OBJ);
     let UPDATED_URL = `${BASE_URL}/posts/${UPDATE_ID}`

    let xhr = new XMLHttpRequest();
    xhr.open('PATCH',UPDATED_URL,true)
    xhr.send(JSON.stringify(UPDATED_OBJ))

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)

            postform.reset();
            let col = document.getElementById(UPDATE_ID)
            let h3 = col.querySelector('.card-header h3')
            let p = col.querySelector('.card-body p')

            h3.innerText = UPDATED_OBJ.title
            p.innnerText = UPDATED_OBJ.body

            updbtn.classList.add('d-none')
            addbtn.classList.remove('d-none')

            spinner.classList.add('d-none')
            snackbar(`The New Post With Id ${UPDATED_ID} is Updated Successfully !!`,'success')

        }else{
            spinner.classList.add('d-none')
        }
    }
}

//REMOVE

function onRemove(ele){
    Swal.fire({
        title : `Are You Sure ,You Want To Remove This Id ?`,
        showCancelButton : true,
        confirmButtonText : 'Remove'
    }).then(result =>{
        cl(result)
        if(result.isConfirmed){
            let REMOVE_ID = ele.closest('.col-md-4').id
            let REMOVE_URL = `${BASE_URL}/posts/${REMOVE_ID}`

            spinner.classList.remove('d-none')

            let xhr = new XMLHttpRequest();
            xhr.open('DELETE',REMOVE_URL,true)
            xhr.send()

            xhr.onload = function (){
                if(xhr.status >= 200 && xhr.status <= 299){
                    ele.closest('.col-md-4').remove()
                    snackbar(`The Post With id ${REMOVE_ID} is Removed Successfully !!!`,'success')

                    spinner.classList.add('d-none')
                }else{
                     snackbar(`something went wrong !!!`)
                     spinner.classList.add('d-none')

                }
            }
        }
    })
}


postform.addEventListener('submit',onPostSubmit);
updbtn.addEventListener('click',onPostUpdate);


