const listGame = [
    {id: 1, name: "Liên Quân Mobile", price: 50.000, category: "Chiến Thuật", publisher: "Garena", quantity: 1},
    {id: 2, name: "Free Fire", price: 30.000, category: "Hành Động", publisher: "Garena", quantity: 1},
    {id: 3, name: "Đấu Trường Chân Lý", price: 100.000, category: "Chiến Thuật", publisher: "Riot", quantity: 1},
    {id: 4, name: "PUBG", price: 70.000, category: "Hành Động", publisher: "VNG", quantity: 1},
];

const createGame = () => {
    let id = prompt("Nhập ID game: ");
    if(listGame.some(s => s.id ===id))
        return alert("ID đã tồn tại vui lòng chọn ID khác");

    let name = prompt("Nhập tên game: ");
    if (name.trim() === "") return alert("Tên Game Không Hợp Lệ!");
    if(listGame.some(s => s.id ===id))
        return alert("Game đã tồn tại trong cửa hàng.");

    let price = prompt("Nhập giá game: ");
    if(price < 0 ){
        return alert("Giá game phải là số nguyên dương");
    }
    let category = prompt("Nhập thể loại game: ");
    if (category === null || category.trim() === "") {
            alert("Thể loại game không hợp lệ!");
        }
    let publisher = prompt("Nhập nhà phát hành game: ");
    if (publisher.trim() === "") return alert("Tên Nhà Phát Hành Không Hợp Lệ!");

    let quantity = prompt("Nhập số lượng game: ");
    if(quantity < 0 ){
        return alert("Số lượng game phải là số nguyên dương");
    }

    let newList = {
        id: id,
        name: name,
        price: price,
        category: category,
        publisher: publisher,
        quantity: quantity,
    };

    listGame.push(newList);
    console.log(listGame);
    alert(`Đã thêm game ${name} vào cửa hàng.`)
};


const displayGame = () => {
    listGame.forEach(p => 
        console.log(`ID: ${p.id}, Tên game: ${p.name}, Giá: ${p.price}, Thể loại: ${p.category}, Nhà phát hành: ${p.publisher}, Số lượng: ${p.quantity}`)
        
    )
};


const updateGame = () => {
    let name = prompt("Nhập tên game cần cập nhật: ");
    let flag = listGame.find(a => a.name === name);
    if(!flag) return alert ("Tên game không tồn tại");

    let newPrice = number(prompt("Nhập giá game mới: "));
    if(isNaN(newPrice) || newPrice <= 0)
        return alert ("Giá game phải là số nguyên dương");

    let newCategory = prompt("Nhập thể loại mới: ");
    if(!category.includes(newCategory))
        return alert ("Thể loại game không hợp lệ.");

     let publisher = prompt("Nhập nhà phát hành game: ");
    if (publisher.trim() === "") return alert("Tên Nhà Phát Hành Không Hợp Lệ!");

    let quantity = prompt("Nhập số lượng game: ");
    if(quantity < 0 ){
        return alert("Số lượng game phải là số nguyên dương");
    }

    alert("Game đã được cập nhật vào cửa hàng.")
};


const deleteGame = () => {
    let name = prompt("Nhập game cần xóa: ");

    let index = listGame.findIndex(b => b.name === name);

    if(index === -1) return alert ("Tên game không tồn tại");

    let confirmDelete = confirm(`Bạn có chắc muốn xóa game: ${name} không?`);
    if(confirmDelete){
        listGame.splice(index, 1);
        alert("Xóa game thành công");
    }
};

const searchGame = () => {
    let name = prompt("Nhập game cần tìm:");

    let findName = listGame.find(b => b.name === name);

    if(!findName) return alert ("Tên game không tồn tại");
    listGame.find(b => 
        alert (`Game tìm thấy là: ${b.name} - ${b.price} - ${b.category} - ${b.publisher}`)
    );

    let category = prompt("Nhập thể loại game cần tìm: ");
    let findCategory = listGame.find(b => b.category === category);

    if(!findCategory) return alert ("Thể loại game không tồn tại:");
    listgame.find(p => 
        alert (`Thể loại game tìm thấy là:  ${p.category}`)
    )
};


const updatePublisher = () => {
    let namePublisher = prompt("Nhập hãng game cần cập nhật")
    let findPublisher = listGame.find(b => b.publisher === publisher);

    if(!Publisher){
         return alert ("Tên nhà phát hành không tồn tại");
    } else{

    }
};


const sortPrice = () => {
    let sort = listGame.sort((a,b) => a.price - b.price);
    console.log("Sắp xếp tăng dần theo giá game: ");
    console.log(sort);

    let sorted = listGame.sort((a,b) => b.price - a.price);
    console.log("Sắp xếp giảm dần theo giá game: ");
    console.log(sorted);
    
};



const showMenu = () => {
    let choice = +prompt(`
===== Quản Lý Các Bản Ghi Game =====
1. Thêm Game
2. Hiển Thị Danh Sách Game
3. Cập Nhật Thông Tin Game
4. Xóa Game
5. Cập Nhật Hãng Game
6. Tìm Game
7. Sắp xếp game theo giá
8. Bán Game
0. Exit
=====================================
Enter your choice:`)
    return choice;
};

const main = () => {
    let condition = true;
    while (condition) {

        switch (showMenu()) {
            case 1:
               createGame();
                break;
            case 2:
                displayGame();
                break;
            case 3:
                updateGame();
                break;
            case 4:
                deleteGame();
                break;
            case 5:
                updatePublisher();
                break;
            case 6:
                searchGame();
                break;
            case 7:
                sortPrice();
                break;
            case 8:
                
                break;
            case 0:
                alert("Goodbye! Thank you for using Games Management System.");
                condition = false;
                break;
            default:
                alert("Invalid choice!");
                break;
        }
    }
}
main();




