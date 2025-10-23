// const data = ["‘Иван’"," ‘Иванов’", "‘Отдел разработки’", "‘Программист’", 2000];
// function func(emp){
// 	let name 	= emp[0];
// 	let surname 	= emp[1];
// 	let department = emp[2];
// 	let position 	= emp[3];
// 	let salary 	= emp[4];
// 	console.log(name, surname, department, position, salary);
// }
// func(data);




const data1 = ['Иван', 'Иванов', 'Отдел разработки', 'Программист', 2000];

function func1([name1,surname1,department1,position1,salary1]) {
    console.log(name1,surname1,department1,position1,salary1)
}
func1(data1)

// const data = ["Иван", "Иванов", "Отдел разработки", "Программист", 2000];
// function func(emp){
// 	let name 	= emp[0];
// 	let surname 	= emp[1];
// 	let info 		= emp[2];
// 	console.log(name, surname, info);
// }
// func(data);

const data2 = ["Иван", "Иванов", "Отдел разработки", "Программист", 2000];
function func2([name2,surname2,info2]) {
    console.log(name2,surname2,info2)
}
func2(data2)



// const data = ["Иван", "Иванов", "Отдел разработки"];
// function func(emp) {
//     let name = emp[0];
//     let surname = emp[1];
//     let department = emp[2];

//     let position;
//     if (emp[3] !== undefined) {
//         position = emp[3];
//     }
//     else {
//         position = "Junior";
//     }
//     console.log(name, surname, department, position);
// }
// func(data);

const data3 = ['Иван', 'Иванов', 'Отдел разработки'];

function func3([name3, surname3, department3, position3 = 'Junior']) {
    console.log(name3, surname3, department3, position3);
}

func3(data3);






// const data = {
// 	color: "red",
// 	width: 400,
// 	height: 500
// };
// function func(options){
// 	let color		= options.color;
// 	let width		= options.width;
// 	let height		= options.height;
// 	console.log(color, width, height);
// }
// func(data);

const data = {
    color: "red",
    width: 400,
    height: 500
};

function func({ color, width, height }) {
    console.log(color, width, height);
}

func(data)