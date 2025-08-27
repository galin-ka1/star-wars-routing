import React, { useEffect, useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const EmailMe = () => {
    const [show, setShow] = useState(false);
    const [redirect, setRedirect] = useState(false); // состояние для перенаправления при закрытии

    useEffect(() => {
        setShow(true); // показываем модальное окно при загрузке компонента
    }, []);

    const handleClose = () => {
        setShow(false);
        setRedirect(true); // активируем при закрытии на главную странице Home
    };

    if (redirect) {
        return <Navigate to="/" />; // ссылка на главную страницу Home
    }

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>About the Creator</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                This site was created by Galina Gross, who studied React and Bootstrap.
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default EmailMe;



