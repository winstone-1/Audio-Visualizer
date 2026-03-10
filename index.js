const input = document.getElementById('audio')
.addEventListener('change', (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();

    reader.addEventListener('load', (e) => {
        const arrayBuffer = e.target.result;

        const audioContext = new (window.AudioContext || window.webkitAudioContext) () ;

        audioContext.decodeAudioData(arrayBuffer, (AudioBuffer, (buffer) => {
         visualize(AudioBuffer, audioContext)
        }))
    })

    reader.readAsArrayBuffer
})

function visualize(AudioBuffer, audioContext) {
    
    const canvas = document.getElementById('canvas')
    canvas.width = canvas.clientWidth
    canvas.height = 200

    
    const analyser = audioContext.createAnalyser()
    analyser.fftSize = 256

    const frequencyBufferLength = analyser.frequencyBinCount
    const frequencyData = new Uint8Array(analyser.frequencyBufferLength)

    const source = audioContext.createBufferSource()
    source.buffer = AudioBuffer
    source.connect(analyser)
    analyser.connect(audioContext.destination)
    source.start()

    canvasContext.fillStyle = "#5271FF";

const center = canvas.height / 2
const barWidth = canvas.width / frequencyBufferLength
const canvasContext = canvas.getContext('2d');
canvasContext.fillRect(0, 0, canvas.width, canvas.height)


   // Visualization loop
    function draw() {
         requestAnimationFrame (draw) 
      canvasContext.fillRect(0, 0, canvas.width, canvas.height)


        analyser.getByteFrequencyData(frequencyData)

        for (let i = 0; i < frequencyBufferLength ; i++) { 

    canvasContext.fillRect(
        i * barWidth,
         canvas.height - frequencyData[i],
          barWidth -1,
           frequencyData[i])
}
    }

draw()

    


}