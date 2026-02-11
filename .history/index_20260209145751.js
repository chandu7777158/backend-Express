const express=require('express')
const app=express()
const port=2001
const cors=require("cors")
const mongoose=require("mongoose")
const router=require("router")
const { create } = require('node:domain')
const { createServer } = require('node:http')


const server=createServer(port,()=>console.log("Server is running in port"),port)
