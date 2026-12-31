import * as ort from
  "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort.min.mjs";

// ONNX Runtime Webin WebAssembly-tiedostot
ort.env.wasm.wasmPaths =
  "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/";

ort.env.wasm.numThreads = 1;

// Kukkaluokat koulutuksessa käytetyssä järjestyksessä
const CLASS_NAMES = [
  "Päivänkakkara",
  "Voikukka",
  "Ruusu",
  "Auringonkukka",
  "Tulppaani"
];

// ImageNet-normalisointi
const MEAN = [0.485, 0.456, 0.406];
const STD = [0.229, 0.224, 0.225];

const IMAGE_SIZE = 224;
const RESIZE_SIZE = 256;

// Mallin osoite muodostetaan JavaScript-tiedoston sijainnista.
// Tämä toimii myös GitHub Pagesin alihakemistossa.
const MODEL_URL = new URL(
  "../models/mobilenet_v3_small.onnx",
  import.meta.url
).href;

// Malli ladataan vain kerran.
let sessionPromise = null;

function loadModel() {
  if (!sessionPromise) {
    sessionPromise = ort.InferenceSession.create(
      MODEL_URL,
      {
        executionProviders: ["wasm"]
      }
    ).catch(error => {
      sessionPromise = null;
      throw error;
    });
  }

  return sessionPromise;
}

// Kuvan esikäsittely
function imageToTensor(image, canvas) {
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Kuvan käsittely ei onnistunut.");
  }

  const width = image.naturalWidth;
  const height = image.naturalHeight;

  // Vastaa PyTorchin Resize(256)-toimintoa:
  // lyhyempi sivu skaalataan 256 pikseliin.
  const scale = RESIZE_SIZE / Math.min(width, height);

  const resizedWidth = Math.floor(width * scale);
  const resizedHeight = Math.floor(height * scale);

  // Rajataan keskeltä 224 x 224 pikselin alue.
  const offsetX = Math.floor(
    (resizedWidth - IMAGE_SIZE) / 2
  );

  const offsetY = Math.floor(
    (resizedHeight - IMAGE_SIZE) / 2
  );

  canvas.width = IMAGE_SIZE;
  canvas.height = IMAGE_SIZE;

  ctx.clearRect(0, 0, IMAGE_SIZE, IMAGE_SIZE);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.drawImage(
    image,
    -offsetX,
    -offsetY,
    resizedWidth,
    resizedHeight
  );

  const pixels = ctx.getImageData(
    0,
    0,
    IMAGE_SIZE,
    IMAGE_SIZE
  ).data;

  const channelSize = IMAGE_SIZE * IMAGE_SIZE;

  const tensorData = new Float32Array(
    3 * channelSize
  );

  // RGB -> float32 -> ImageNet-normalisointi
  // Tallennusjärjestys: NCHW
  for (let i = 0; i < channelSize; i++) {
    const pixelIndex = i * 4;

    for (let channel = 0; channel < 3; channel++) {
      const value =
        pixels[pixelIndex + channel] / 255;

      tensorData[channel * channelSize + i] =
        (value - MEAN[channel]) / STD[channel];
    }
  }

  return new ort.Tensor(
    "float32",
    tensorData,
    [1, 3, IMAGE_SIZE, IMAGE_SIZE]
  );
}

// Muutetaan logitit todennäköisyyksiksi.
function softmax(logits) {
  const maxValue = Math.max(...logits);

  const exponentials = logits.map(
    value => Math.exp(value - maxValue)
  );

  const sum = exponentials.reduce(
    (total, value) => total + value,
    0
  );

  return exponentials.map(
    value => value / sum
  );
}

// Näytetään luokittelun tulokset.
function showResults(probabilities, resultsElement) {
  resultsElement.replaceChildren();

  const predictions = CLASS_NAMES.map(
    (name, index) => ({
      name,
      probability: probabilities[index]
    })
  );

  predictions.sort(
    (a, b) => b.probability - a.probability
  );

  const heading = document.createElement("h3");
  heading.textContent =
    `Neuroverkon ennuste: ${predictions[0].name}`;

  resultsElement.appendChild(heading);

  for (const prediction of predictions) {
    const row = document.createElement("div");
    row.style.marginBottom = "1rem";

    const label = document.createElement("label");
    const percent = (
      prediction.probability * 100
    ).toFixed(1);

    label.textContent =
      `${prediction.name}: ${percent} %`;

    const bar = document.createElement("progress");
    bar.max = 100;
    bar.value = prediction.probability * 100;

    bar.style.display = "block";
    bar.style.width = "100%";

    label.appendChild(bar);
    row.appendChild(label);
    resultsElement.appendChild(row);
  }
}

// Luokittelijan alustaminen
function initializeClassifier() {
  const root = document.getElementById(
    "flower-classifier"
  );

  // Muilla Zensical-sivuilla ei tehdä mitään.
  if (!root) return;

  // Estetään saman käyttöliittymän alustaminen kahdesti.
  if (root.dataset.initialized === "true") return;

  root.dataset.initialized = "true";

  const fileInput = root.querySelector("#flower-image");
  const button = root.querySelector("#classify-button");
  const canvas = root.querySelector("#flower-preview");
  const status = root.querySelector("#model-status");
  const results = root.querySelector("#flower-results");

  let selectedImage = null;

  fileInput.disabled = true;
  button.disabled = true;

  status.textContent = "Ladataan neuroverkkoa...";

  loadModel()
    .then(() => {
      fileInput.disabled = false;
      status.textContent =
        "Neuroverkko on valmis. Valitse kukkakuva.";
    })
    .catch(error => {
      status.textContent =
        "Neuroverkon lataaminen epäonnistui: " +
        error.message;
    });

  // Kuvan valitseminen
  fileInput.addEventListener("change", async event => {
    const file = event.target.files[0];

    button.disabled = true;
    selectedImage = null;
    results.replaceChildren();

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      status.textContent =
        "Valitse kuvatiedosto.";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    try {
      const image = new Image();
      image.src = imageUrl;
      await image.decode();

      selectedImage = image;

      // Näytetään mallille annettava rajattu kuva.
      imageToTensor(image, canvas);

      button.disabled = false;
      status.textContent =
        "Kuva on valmis tunnistettavaksi.";
    } catch (error) {
      status.textContent =
        "Kuvan avaaminen epäonnistui: " +
        error.message;
    } finally {
      URL.revokeObjectURL(imageUrl);
    }
  });

  // Neuroverkon suorittaminen
  button.addEventListener("click", async () => {
    if (!selectedImage) return;

    button.disabled = true;
    results.replaceChildren();

    status.textContent =
      "Neuroverkko käsittelee kuvaa...";

    try {
      const session = await loadModel();

      const tensor = imageToTensor(
        selectedImage,
        canvas
      );

      const outputs = await session.run({
        input_tensor: tensor
      });

      const logits = Array.from(
        outputs.logits.data
      );

      if (logits.length !== CLASS_NAMES.length) {
        throw new Error(
          "Mallin tulosteen koko ei vastaa kukkaluokkia."
        );
      }

      const probabilities = softmax(logits);

      showResults(probabilities, results);

      status.textContent =
        "Luokittelu valmis.";
    } catch (error) {
      status.textContent =
        "Luokittelu epäonnistui: " +
        error.message;
    } finally {
      button.disabled = false;
    }
  });
}

// Zensicalin instant navigation
if (typeof document$ !== "undefined") {
  document$.subscribe(() => {
    initializeClassifier();
  });
} else if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeClassifier
  );
} else {
  initializeClassifier();
}