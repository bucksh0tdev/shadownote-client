import axios from "axios";
import React, { useState, createContext, useContext, useEffect, useRef } from "react";
import { NextCryptr } from "next-cryptr";
import {Buffer} from 'buffer';
import config from "../config.js";
import useWebSocket, { ReadyState } from 'react-use-websocket';
import toast from "react-hot-toast";
import { getFingerprint } from "./fingerprint.js";
import utils from "./utils.js";

const authContext = createContext();

const Auth = ({ children }) => {
    const [auth, setAuth] = useState({
        status: "connecting",
        page: 0,
        interval: null,
        comments: [],
        popular: [],
        onlines: 1
    });
    const authRef = useRef(auth);
    const { sendMessage, lastMessage, readyState } = useWebSocket((config.dev) ? config.devwebsocket : config.websocket, {
        shouldReconnect: () => true,
        reconnectAttempts: 9999,
        reconnectInterval: 2000
    });

    useEffect(() => {
        authRef.current = auth;
    }, [auth]);

    useEffect(() => {
        if(readyState == ReadyState.OPEN && auth?.status == "connecting") {
            const sendLogin = async() => {
                let jsonGen;

                try {
                    jsonGen = JSON.stringify(await getFingerprint());
                } catch(err) {
                    jsonGen = null;
                }

                send({
                    type: "login",
                    fingerprint: String(jsonGen)
                });
            }
            sendLogin();
        } else if(readyState == ReadyState.CLOSED) {
            clearInterval(auth?.interval);
            if(auth?.status !== "error")
                setAuth(old => ({
                    status: "connecting",
                    page: 0,
                    interval: null
                }));
        }
    }, [readyState]);

    const interval = () => {
        send({
            type: "ping"
        });
    }

    useEffect(() => {
        if (auth.status === "connected") {
            const getInterval = setInterval(() => {
                interval();
            }, 10000);
            return () => {
                clearInterval(getInterval);
            }
        }
    }, [auth.status]);

    const messageRunner = async(data) => {
        try {
            let parsed = JSON.parse(data);
            if(parsed?.code == 200) {
                interval();
                await utils.waitForState(() => authRef?.current?.popular, false, true);
                setAuth(old => ({ ...old, status: "connected" }));
            } else if(parsed?.code == 201 && parsed?.comments && parsed?.popular) {
                setAuth(old => ({ ...old,
                    comments: parsed?.comments,
                    popular: parsed?.popular,
                    onlines: parsed?.onlines
                }));
            } else if(parsed?.code == 999) {
                toast[parsed?.type](parsed?.message)
            }
        } catch(err) {
            return false;
        }
    };

    useEffect(() => {
        if(!lastMessage?.data) return;
        messageRunner(lastMessage?.data)
    }, [lastMessage])

    const send = async(dataG) => {
        if(authRef?.current?.status != "connected" && authRef?.current?.status != "connecting") return;
        var data = {
            date: new Date().getTime(),
            ...dataG
        };
        await sendMessage(String(JSON.stringify(data)));
    }

    const authContextValue = {
        auth,
        setAuth,
        send
    };
    
    return (
        <authContext.Provider value={authContextValue}>
            {children}
        </authContext.Provider>
    );

}

const useAuth = () => {
    const context = useContext(authContext);
    if (!context) {
      throw new Error("Problem 101");
    }
    return context;
  };
  
export { Auth, useAuth };