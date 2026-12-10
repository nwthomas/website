#!/usr/bin/env bash

# Prints a fresh RFC 4122 UUID, one per line, for use in shell pipelines
bun -e "console.log(crypto.randomUUID())"
