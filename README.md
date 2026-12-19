## Express Containerized
Express Containerized is a simple sample express app with postgres database integration.

[https://hub.docker.com/r/zeelz/express-containerized](https://hub.docker.com/r/zeelz/express-containerized)


### Environment variables

PORT (optional)
DB_USER
DB_HOST
DB_NAME
DB_PASSWORD (optional)
DB_PORT

### Example Run

```docker run -d -p 3000:3000 \
--platform linux/amd64 \
-e "DB_USER=zeelz" \
-e "DB_HOST=4.tcp.eu.ngrok.io" \
-e "DB_NAME=postgres" \
-e "DB_PORT=27784" zeelz/express-containerized:TAG
```


###Available routes

GET /

GET /users

POST /users {name, email}


## Overview of Terraform, Ansible

This repository contains Terraform Iac script to provision EC2 on AWS using GitHub Action and GitLab CI

It is connected to two remotes:
github  zeelz:zeelz/terraform-aws.git
origin  gitlab:Zeelz/express-containerized.git

Working branch: dev

git commit -am "Update ..." -m "..." && git push -uf origin dev
git commit -am "Update ..." -m "..." && git push github dev


--- flesh this out later

GITHUB ACTIONS

remote: github
branch: dev

### EC2 Provisioning with Terraform
.github/workflows/terraform.yaml has provision and destroy jobs.
Disable destroy job with `if: false` to run provision job and vice versa.


- build image and push to docker hub
- ssl pull and run container app
- ansible deploy app - pm2

- build image and push to docker hub
- helm deploy container app (eks cluster provisoned by another repo - aws-eks-infra)

## GITLAB-CI

remote: origin
branch: dev

main pipeline file: .gitlab-ci.yml
local imports: `.gitlab/ci/`

### comment/uncomment to run or not run

  - local: .gitlab/ci/aws-configure.yml

  #### EC2 provisioning
  - local: .gitlab/ci/terraform-plan.yml
  - local: .gitlab/ci/terraform-apply.yml

  ####  Docker build, push & scan 
  - local: .gitlab/ci/docker-build-push.yml
  - local: .gitlab/ci/scout-cves.yml # failing job, troubleshoot
  
  #### Deploy to EC2 with Docker using SSH
  - local: .gitlab/ci/ec2-ssh-deploy-with-docker.yml

  #### Deploy to EC2 with PM2 using Ansible
  - local: .gitlab/ci/ansible.yml
    Needs docker build & push

  #### Deploy with Helm to EKS
  - local: .gitlab/ci/eks-helm-deploy.yml
    Needs docker build & push

### DOCKER COMPOSE
...

### APP RUNNER
...

### HELM

`eks-helm-deploy.yml`
Deploys express app to a provisioned EKS cluster
Express app image repo: 
Helm assets: `/helm/express-containerized/`
