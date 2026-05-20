export default function HelloWorld() {
  const propsUserCard = {
    nama: "Riska Anjani",
    nim: "2455301236",
    tanggal: "2026-03-11",
  };

  return (
    <div>
     <img src="img/cyberpunk.png" width="100%"/>
      <h1>Hello World</h1>
      <p>Selamat Belajar ReactJs</p>
      <GreetingBinjai />
      <QuoteText />
      <UserCard
        nama="Riska Anjani"
        nim="2455301236"
        tanggal={new Date().toLocaleDateString()}
      />
      <UserCard {...propsUserCard} />
    </div>
  );
}

function GreetingBinjai() {
  return <small>Salam dari Riska Cantik</small>;
}

function QuoteText() {
  const text = "Mulutmu Harimaumu";
  const text2 = "Aku ingin jadi macan rawrrrrr";
  return (
    <div>
      <hr />
      <p>{text.toLowerCase()}</p>
      <p>{text2.toUpperCase()}</p>
    </div>
  );
}

function UserCard(props) {
  return (
    <div>
      <hr />
      <h3>Nama: {props.nama}</h3>
      <p>NIM: {props.nim}</p>
      <p>Tanggal: {props.tanggal}</p>
    </div>
  );
}
