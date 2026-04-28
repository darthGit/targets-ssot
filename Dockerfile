FROM alpine:latest

ARG PB_VERSION=0.37.4

RUN apk add --no-cache \
    unzip \
    ca-certificates \
    git \
    openssh-client \
    bash \
    jq \
    sqlite

ADD https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip /tmp/pb.zip
RUN unzip /tmp/pb.zip -d /pb/
RUN mkdir -p /pb/pb_hooks /pb/scripts /pb/targets

COPY ./pb_migrations /pb/pb_migrations
COPY ./pb_hooks /pb/pb_hooks
COPY ./scripts /pb/scripts

ENV TARGETS_PATH="pb/targets"
ENV PB_PORT="8080"

EXPOSE ${PB_PORT}

CMD ["sh", "-c", "/pb/pocketbase serve --http=0.0.0.0:${PB_PORT}"]
