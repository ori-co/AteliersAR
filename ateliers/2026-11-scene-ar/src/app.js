const onxrloaded = () => {
  XR8.XrController.configure({
    imageTargetData: [
      require('../image-targets/planete-fusee.json'),
      require('../image-targets/Projet Sapin 28.json'),
      require('../image-targets/42F.json'),
      require('../image-targets/Fhone extraterrestre.json'),
      require('../image-targets/Projet special.json'),
      require('../image-targets/StarWars.json'),
      require('../image-targets/Loulou.json')
    ],
  })
}
window.XR8 ? onxrloaded() : window.addEventListener('xrloaded', onxrloaded)
