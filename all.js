


let jsonData = [];
let addAllData = [];
let totalArea = {};
let chartInfor;


axios.get('https://raw.githubusercontent.com/hexschool/js-training/main/travelApi.json')
    .then((res)=>{
        jsonData = res.data.data
        init(jsonData);
        addAllData = [...jsonData];
        renderChart();

    })




const ticketCardArea = document.querySelector(".ticketCard-area");
const regionSearch = document.querySelector(".regionSearch");
const searchResultText = document.querySelector("#searchResult-text");

const addTicketBtn = document.querySelector(".addTicket-btn");
const alertmMessagePList = document.querySelectorAll('.alert-message p');

const ticketName = document.querySelector("#ticketName");
const ticketImgUrl = document.querySelector("#ticketImgUrl");
const ticketRegion = document.querySelector("#ticketRegion");
const ticketPrice = document.querySelector("#ticketPrice");
const ticketNum = document.querySelector("#ticketNum");
const ticketRate = document.querySelector("#ticketRate");
const ticketDescription = document.querySelector("#ticketDescription");

const addTicketForm = document.querySelector(".addTicket-form");
const cantFindArea = document.querySelector(".cantFind-area");



let ticketArr = [
    ticketName,
    ticketImgUrl,
    ticketRegion,
    ticketPrice,
    ticketNum,
    ticketRate,
    ticketDescription,
]


addTicketBtn.addEventListener("click",()=>{

    let isPass = true

    ticketArr.forEach((item, index)=>{
        if(!item.value || item.value.trim() === "") {
            alertmMessagePList[index].innerHTML = `
                <i class="fas fa-exclamation-circle"></i><span>必填!</span>`;
            isPass = false;
            console.log(index);
        }else if(item.value && !item.value.trim() === ""){
            isPass = true;
        } else {
            alertmMessagePList[index].innerHTML = ""; 
        }
    });



    if(isPass){
        addticketInfor();
        newCard(addAllData)
        clearTicketInfor();
        cantFindArea.style.display = 'none';
    }
    
})




// 手動新增資料
function  addticketInfor(){
    addAllData.push({
        area: ticketRegion.value,
        group: Number(ticketRate.value),
        imgUrl: ticketImgUrl.value,
        name: ticketName.value,
        description: ticketDescription.value,
        rate: Number(ticketNum.value),
        price: Number(ticketPrice.value),
    })

}


// 清空表單
function  clearTicketInfor(){
    addTicketForm.reset();
}

// 新增卡片
function createTicketCard(item){
    return `<li class="ticketCard">
                <div class="ticketCard-img">
                <a href="#">
                    <img src="${item.imgUrl}" alt="">
                </a>
                <div class="ticketCard-region">${item.area}</div>
                <div class="ticketCard-rank">${item.rate}</div>
                </div>
                <div class="ticketCard-content">
                <div>
                    <h3>
                    <a href="#" class="ticketCard-name">${item.name}</a>
                    </h3>
                    <p class="ticketCard-description">
                    ${item.description}
                    </p>
                </div>
                <div class="ticketCard-info">
                    <p class="ticketCard-num">
                    <span><i class="fas fa-exclamation-circle"></i></span>
                    剩下最後 <span id="ticketCard-num"> ${item.group} </span> 組
                    </p>
                    <p class="ticketCard-price">
                    TWD <span id="ticketCard-price">$${item.price}</span>
                    </p>
                </div>
                </div>
            </li>`

}


function init(jsonData){
    let ticketCardContent = '';
    
    jsonData.forEach((item)=>{
        ticketCardContent += createTicketCard(item);
    })

    ticketCardArea.innerHTML = ticketCardContent;
    searchResultText.textContent = `本次搜尋共 ${jsonData.length} 筆資料`
    regionSearch.value = "全部地區";
}



function newCard(addAllData){
    let ticketCardContent = '';

    addAllData.forEach((item)=>{
        ticketCardContent += createTicketCard(item);
    })

    ticketCardArea.innerHTML = ticketCardContent;
    searchResultText.textContent = `本次搜尋共 ${addAllData.length} 筆資料`
    regionSearch.value = "全部地區"

    renderChart();

}



regionSearch.addEventListener('change',(e)=>{
    let content = ``;
    let arr = [];
    

    addAllData.forEach((item)=>{
        if(e.target.value === "全部地區"){
            arr.push(item);
            content += createTicketCard(item);
            
        }else if(e.target.value === item.area){
            arr.push(item);
            content += createTicketCard(item);
        }
    })

    if (arr.length === 0) {
        cantFindArea.style.display = 'block';
    } else {
        cantFindArea.style.display = 'none';
    }

    searchResultText.textContent = `本次搜尋共 ${arr.length} 筆資料`;
    ticketCardArea.innerHTML = content;

})



function renderChart(){
    totalArea = {};

    addAllData.forEach((item,index)=>{
        if(totalArea[addAllData[index].area] === undefined){
            totalArea[addAllData[index].area] = 1;
        }else{
            totalArea[addAllData[index].area] += 1;
        }
    })
    chartInfor = Object.entries(totalArea);

    const chart = c3.generate({
        data: {
            columns: chartInfor,
            type : 'donut',
        },
        donut: {
            title: "套票地區比重",
            width: 13,
            label: {
                show: false
            }
        },
        color: {
            pattern: ['#f6bd60', '#8075ff', '#84a59d','#5fa8d3','#edafb8']
        }
    });

}








