import React from 'react'
import Modal from 'react-bootstrap/Modal'
import Button from'react-bootstrap/Button'

function CustomModal({
    title, show, handleClose, handleSave, savebuttonText, children
}) {
  return (
    <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>{children}</Modal.Body>
      </Modal>
  )
}

export default CustomModal