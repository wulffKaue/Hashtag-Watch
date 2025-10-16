const PreviewImage = document.querySelector("#visualizacao img");
const TitleProduct = document.querySelector("h1");
const NameColor = document.querySelector("#nome-cor-selecionada");
const MiniImageColor0 = document.getElementById("0-imagem-miniatura");
const MiniImageColor1 = document.getElementById("1-imagem-miniatura");
const MiniImageColor2 = document.getElementById("2-imagem-miniatura");

const OptionsSize = ["41mm", "45mm"];
const OptionsColor = [
  "Verde-cipreste",
  "Azul-inverno",
  "Meia-noite",
  "Estelar",
  "Rosa-claro",
];

let ImageSelect = 1;
let BoxScaleSelected = 1;
let NumColorSelected = 1;

function UpdateImageSelect() {
  const InputSelect = document
    .querySelector('[name="opcao-imagem"]:checked')
    .id.charAt(0);
  ImageSelect = InputSelect;

  PreviewImage.src =
    "./imagens/opcoes-cores/imagens-" +
    OptionsColor[NumColorSelected].toLowerCase() +
    "/imagem-" +
    ImageSelect +
    ".jpeg";

  console.log("imagem " + ImageSelect + " selecionada");
}

function UpdateScale() {
  const BoxSelected = document
    .querySelector('[name="opcao-tamanho"]:checked')
    .id.charAt(0);

  BoxScaleSelected = BoxSelected;

  const Size = OptionsSize[BoxScaleSelected];

  TitleProduct.innerText =
    "Pulseira loop esportiva " +
    OptionsColor[NumColorSelected].toLowerCase() +
    " para caixa de " +
    Size;

  if (Size === "41mm") {
    PreviewImage.classList.add("caixa-pequena");
  } else {
    PreviewImage.classList.remove("caixa-pequena");
  }

  console.log("tamanho " + OptionsSize[BoxScaleSelected] + " selecionado");
}

function UpdateColorSelected() {
  const BoxColorSelected = document
    .querySelector("[name=opcao-cor]:checked")
    .id.charAt(0);

  NumColorSelected = BoxColorSelected;

  const Color = OptionsColor[NumColorSelected];

  TitleProduct.innerText =
    "Pulseira loop esportiva " +
    Color.toLowerCase() +
    " para caixa de " +
    OptionsSize[BoxScaleSelected];

  NameColor.innerText = "Cor - " + Color;

  PreviewImage.src =
    "./imagens/opcoes-cores/imagens-" +
    Color.toLowerCase() +
    "/imagem-" +
    ImageSelect +
    ".jpeg";

  MiniImageColor0.src =
    "./imagens/opcoes-cores/imagens-"+ Color.toLowerCase() +"/imagem-0.jpeg";
  MiniImageColor1.src =
    "./imagens/opcoes-cores/imagens-" + Color.toLowerCase() + "/imagem-1.jpeg";
  MiniImageColor2.src =
    "./imagens/opcoes-cores/imagens-" + Color.toLowerCase() + "/imagem-2.jpeg";

    console.log(BoxColorSelected)
}
