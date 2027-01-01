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

This repository contains Iac for EC2 provisioning with Terraform, Docker build and push, and Ansible deployment using PM2.

Contact pipepline scripts for GitHub Action and GitLab CI

It is connected to two remotes:
github  zeelz:zeelz/terraform-aws.git
origin  gitlab:Zeelz/express-containerized.git

Working branch: dev

git commit -am "Update ..." -m "..." && git push -uf origin dev
git commit -am "Update ..." -m "..." && git push github dev


## GITHUB ACTIONS

remote: github
branch: dev

### EC2 Provisioning with Terraform
.github/workflows/terraform.yaml has provision and destroy jobs.
Disable destroy job with `if: false` to run provision job and vice versa.

Terraform & Ansible workflows have been decoupled. Update NEW_TF_EC2_IP secret with IP from tf apply before running ansible workflow.
Maybe later update the NEW_TF_EC2_IP secret from tf workflow

### Docker Build and Push
.github/workflows/build-push.yaml 

### Ansbile Deploy (PM2)
.github/workflows/ansible.yaml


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

### DOCKER COMPOSE
... explain


TODO

#version.json
- Use free nvidia netron model to generate code name. API in Hopstoch
- CI pipeline writes build number to version file