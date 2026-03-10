const input = document.getElementById('audio')
.addEventListener('change', (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();

    reader.addEventListener('load', (e) => {
        const arrayBuffer = e.target.result;

        const audioContext = new (window.AudioContext || window.webkitAudioContext) () ;

        audioContext.decodeAudioData(arrayBuffer, (AudioBuffer, (buffer) => {
         
        }))
    })

    reader.readAsArrayBuffer
})

function visualize(AudioBuffer) {
    const canvas = document.getElementById('canvas')
    canvas.width = 800
    canvas.height = 200

    const analyser = audioContext.createAnalyser()


    const canvasContext = canvas.getContext('2d');

const channelData = AudioBuffer.getChannelData(0);

const numberofChunks = 100;
const chunkSize = Math.ceil(channelData.length / numberofChunks);

canvasContext.fillStyle = "#5271FF";

const center = canvas.height / 2
const barWidth = canvas.widht / numberofChunks

for (let i = 0; i < numberofChunks; i++) {
    const chunk = channelData.slice(i*chunkSize, (i + 1) * chunkSize);

    const min = Math.min(...chunk) *20
    const max = Math.max(...chunk) *20

    canvasContext.fillRect(i * barWidth,
         center - max,
          barWidth,
           max + Math.abs(min))
}
}