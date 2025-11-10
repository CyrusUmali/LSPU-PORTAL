import React, { useState } from 'react';
import "./other.css";

const Study = (props) => {

    const [content, setContent] = useState({
        question: null, answer: null
    })


    const btnClick = (op) => {


        switch (op) {
            case 1: setContent({
                question:

                    <p>1.What is HTTP. </p>

                , answer:

                    <p>

                        HTTP is a protocol used for communication between web browsers and servers.
                        It is the foundation of data communication on the World Wide Web.
                        It operates as a request-response protocol, where a client (usually a web browser)
                        sends an HTTP request to a server, and the server responds with an HTTP response containing
                        the requested data.


                    </p>

            }); break;


            case 2: setContent({
                question:

                    <p>2. What is HTTPS and how does it differ from HTTP.</p>

                , answer:

                    <p>
                        HTTPS is the secure version of HTTP. It adds a layer of encryption using SSL/TLS
                        (Secure Sockets Layer/Transport Layer Security) protocols to ensure that the data exchanged
                        between the client and server is encrypted and secure.
                        HTTPS is used to protect sensitive information such as login credentials,
                        personal data, and financial transactions.


                    </p>

            }); break;



            case 3: setContent({
                question:

                    <p>3.What are the parts of an HTTP request?</p>

                , answer:

                    <p>
                        Request Line: Specifies the HTTP method (GET, POST, etc.), the requested resource (URL), and the HTTP version.
                        <br />
                        Headers: Additional information sent with the request, including details like the user agent, accepted content types, and more.
                        <br />
                        Body (optional): Data sent with the request, typically used in POST requests to send form data or other payload.

                    </p>

            }); break;






            case 4: setContent({
                question:

                    <p>4. What are the parts of an HTTP response  </p>

                , answer:

                    <p>
                        Status Line: Contains the HTTP version, a status code indicating the result
                        of the request, and a brief message. <br />
                        Headers: Similar to request headers, providing additional information
                        about the server's response. <br />
                        Body (optional): The actual data or content being sent back from
                        the server as a response to the request.
                    </p>

            }); break;

            case 5: setContent({
                question:

                    <p>5. What are   HTTP headers and what is their role in client-server commmunication? </p>

                , answer:

                    <p>
                        HTTP headers are metadata elements in both requests and responses transmitted
                        between the client and the server during HTTP communication. <br />
                        Headers carry information about the browser, the server, the requested resource,
                        accepted content types, and more. <br />
                        They play a crucial role in controlling various aspects of the request and response, such as caching, content negotiation, authentication, and security settings.
                    </p>

            }); break;


            case 6: setContent({
                question:

                    <p>6. What are HTTP status Codes and what is their role in client-server commmunication?</p>

                , answer:

                    <p>
                        HTTP status codes indicate the outcome of an HTTP request and
                        are included in the response's status line. <br />
                        Status codes are three-digit numbers grouped into different classes
                        (1xx for informational, 2xx for success, 3xx for redirection, 4xx for client
                        errors, and 5xx for server errors). <br />
                        They provide information about whether a request was successful, redirected, or encountered an error, helping clients and developers understand how to handle the response. For example, a 200 status code indicates success, while a 404 status code signifies that the requested resource was not found.
                    </p>

            }); break;







        }


    }

    return (
        <div className='Study-Container'>

            <div className='body-cont'>


                <div className='question-cont'>

                    {content.question}
                </div>

                <div className='answer-cont'>

                    {content.answer}


                </div>


                <div className='content-ctrl'>

                    <button onClick={() => btnClick(1)}>1</button>
                    <button onClick={() => btnClick(2)}>2</button>
                    <button onClick={() => btnClick(3)}>3</button>
                    <button onClick={() => btnClick(4)}>4</button>
                    <button onClick={() => btnClick(5)}>5</button>
                    <button onClick={() => btnClick(6)}>6</button>


                </div>


            </div>



        </div>
    )
}

export default Study;
