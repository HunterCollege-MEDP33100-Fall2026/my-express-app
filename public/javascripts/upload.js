var myWidget = cloudinary.createUploadWidget({
  cloudName: 'deybrw1jy', 
  uploadPreset: 'todolist'
    }
  , (error, result) => { 
    if (!error && result && result.event === "success") { 
      console.log('Done! Here is the image info: ', result.info); 
      const imageUrl = result.info.secure_url;
      const imageEl = document.createElement('img');
      imageEl.id = "image";
      imageEl.src = imageUrl;
      const form = document.getElementById('form');
      form.appendChild(imageEl);
    }
  }
)

document.getElementById("upload_widget").addEventListener("click", function(){
    myWidget.open();
  }, false);