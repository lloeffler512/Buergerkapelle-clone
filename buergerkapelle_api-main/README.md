# buergerkapelle_api

## Create Dockerimage

1. cmd into root folder of the Project
2. RUN docker build . -t buergerkapelle-api-stg
3. Create a new Docker Container with this image with the Port 443

To export the Docker Image to .tar use the following command:

RUN docker save -0 [Name].tar [IMAGEID]

If you run this command in a non specific CMD window, the file will be stored in the User-Folder
If you run it in the root folder of the Porject, it will be saved there!

Then Import the Docker file into Portainer:
Link: https://89.58.39.50:9443/#!/2/docker/images/import

Then SSH into the v-Server and use the following command to rename the image:
docker tag [IMAGEID] [NewTag]:latest
