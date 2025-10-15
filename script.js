import {menuArray} from './data.js'
// turn into PWA
const container= document.getElementById("container")
const orderContainer= document.getElementById('orders-container')
const ordersBox= document.getElementById("orders-box")
const paymentForm= document.getElementById('modal-form')
const orderComplete=document.getElementById('order-complete')
const stars= document.querySelectorAll(".fa-star")
const ratingContainer= document.getElementById('rating-container')

let  orders=[]
let ordersHtml;

renderMenu()
//event listeners
document.addEventListener('DOMContentLoaded',()=>{
    const modal=document.getElementById('modal')
    
    document.addEventListener("click",(e)=>{

        //Add button
        if(e.target.dataset.add){
            addOrders(e.target.dataset.add)
        }
        //Remove Button
        if(e.target.dataset.remove){
            removeOrder(e.target.dataset.remove)
        }

        //Modal Display
        if(e.target.id==='modal'){
            modal.classList.add('hidden')
        }
        if(e.target.id==='complete'){
            //Search for how to do this only with orders array has items
            modal.classList.remove('hidden')
        }
        if(e.target.id==='close-btn'){
            modal.classList.add('hidden')
        }
       
    
})
    //Modal display with esc key
    document.addEventListener('keydown',(e)=>{
        if(e.key==='Escape'){
            modal.classList.add('hidden')
        }
    })
    //Modal Form
    paymentForm.addEventListener('submit',(e)=>{
        submit(e)

    })
})



//Add Orders

// when the add icon is clicked it's corresponding obj added to orders array
function addOrders(itemId){
    //get obj filter array
    orderContainer.classList.remove('hidden')
    const menuObj= menuArray.filter((menu)=>{
        return menu.id== itemId
        
    })[0]

    //get info from obj and add it to orders array
    if(orders.includes(menuObj)===false){
        orders.push(menuObj)
    }
    //
    //Display total
    total()
   //render Html with obj info with map
   renderOrders()

}



//Remove Orders
function removeOrder(itemId){
    
    const orderObj = orders.filter((order)=>{
            return order.id==itemId
    })[0]
    
    orders=orders.filter((order)=>{
        return order!==orderObj
    })
    //get Total
    total()
    renderOrders()
}

//After Submition

function submit(e){
    e.preventDefault()
    const name = new FormData(paymentForm).get('fullName')
    orderComplete.classList.remove('hidden')
    orderComplete.innerHTML=`<div><p>Thanks, ${name} Your order is on its way!</p></div>`
    modal.classList.add('hidden')
    ratingContainer.classList.remove('hidden')
    orderContainer.classList.add('hidden')
}


/* Total calculation */
function total(){
    const totalElement=document.getElementById('total')
    

    //using Reduce to get total
    let  totalPrice = orders.reduce((total,nextElement)=>{
        return total+nextElement.price
    },0)


    //Discount
    let foundName1;
    let foundName2;
    orders.forEach((order)=>{
        if(order.name==='Pizza'){
            foundName1= true
        }
        else if(order.name==='Hamburger'){
            foundName2=  true
        }
        
    })       
    
    if(foundName1 && foundName2 ){
        totalPrice*=.9
    }
    
    //Display total
    totalElement.textContent= totalPrice.toFixed(1)
    
}

//Rating

stars.forEach((star)=>{
    //click stars event listener
    
    star.addEventListener('click',()=>{
        const currentRating=parseInt(star.getAttribute('data-rating'))
        updateStars(currentRating)
    })
   
    
})

//Update rate on CLICK 
function updateStars(rating){
    
    stars.forEach((star)=>{
        if(parseInt(star.getAttribute('data-rating'))<=rating){
            
            star.classList.add('active')
        }
        else{
            star.classList.remove('active')
        }
    })
}



//Render Html
function renderMenu(){
    //Map method
    const containerHtmL= menuArray.map((menuItem)=>{

        //object destructuring getting every property of the objecct into a variable
            const {name,
            ingredients,
            price,
            emoji,
            id}=menuItem
            
        return`
                <div class="menuItem">
                    <div class='emoji'>${emoji}</div>
                    <div>
                        <p>${name}</p>
                        <p>${ingredients.join(', ')}</p>
                        <p>$${price}</p>
                    </div>
                    <div data-add="${id}" >Plus</div>
                
                </div>
        `
        //Join
    }).join(' ')

    container.innerHTML=containerHtmL

}

function renderOrders(){
    const ordersHtml=orders.map((order)=>{
            return `
            <div class='order'>
                <p>${order.name}   <i class="fa-solid fa-x" data-remove="${order.id}"></i></p>
                <p class="last-item">$${order.price}</p>
            </div>
            `
   }).join(' ')
   
   ordersBox.innerHTML=ordersHtml
}

