import React,{useMemo,useState} from 'react'
import {io} from 'socket.io-client';
const socketContext = React.createContext(null);

export const SocketProvider = (props) => {

    const socket = useMemo(
        () => 
            io({
                host: 'localhost',
                port:8001,
            }),
            []
    );

  return (
    <socketContext.Provider value={socket}>
        {props.children}

    </socketContext.Provider>
  )
}


