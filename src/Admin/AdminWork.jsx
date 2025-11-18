import React from 'react';
import { Button, Form, Modal, Badge, Dropdown } from 'react-bootstrap';
import { useState, useEffect, useRef } from 'react';
import { fetchdateWork } from '../data/dateWork.jsx';

const AdminWork = () => {
  // State
  const [formValid, setFormValid] = useState(false);
  const [workRaw, setWorkRaw] = useState([]);
  const [curPage, setCurPage] = useState(1);
  const itemsPerPage = 7;

  // Modal
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);

  const handleShow = () => {
    resetForm();
    setFormValid(false); // รีเซ็ต validate ทุกครั้งที่เปิด modal
    setShow(true);
  };

  // Refs
  const newIdRef = useRef();
  const newnameworkRef = useRef();
  const newdetailRef = useRef();
  const newcustomerRef = useRef();
  const newdateworkRef = useRef();
  const newroleRef = useRef();
  const newtypeworkRef = useRef();

  // โหลดข้อมูลตั้งต้น
  useEffect(() => {
    setWorkRaw(fetchdateWork());
  }, []);

  // รีเซ็ตฟอร์มทุกครั้งที่เปิด Modal
  const resetForm = () => {
    if (newnameworkRef.current) newnameworkRef.current.value = "";
    if (newdetailRef.current) newdetailRef.current.value = "";
    if (newcustomerRef.current) newcustomerRef.current.value = "";
    if (newdateworkRef.current) newdateworkRef.current.value = "";
    if (newroleRef.current) newroleRef.current.value = "";
    if (newtypeworkRef.current) newtypeworkRef.current.value = "";
  };

  // ฟังก์ชันตรวจสอบข้อมูลครบ
  const checkFormValid = () => {
    const namework = newnameworkRef.current?.value || '';
    const detail = newdetailRef.current?.value || '';
    const typework = newtypeworkRef.current?.value || '';
    const role = newroleRef.current?.value || '';
    const customer = newcustomerRef.current?.value || '';
    const datework = newdateworkRef.current?.value || '';

    setFormValid(
      namework.trim() !== '' &&
      detail.trim() !== '' &&
      typework !== '' &&
      datework !== '' &&
      role.trim() !== '' &&
      customer.trim() !== ''
    );
  };

  // ลบรายการ
  const deleteClicked = (id) => {
    setWorkRaw(workRaw.filter((work) => work.id !== id));
  };

  // บันทึกรายการใหม่
  const saveClicked = () => {
    if (!formValid) return;

    const newWork = {
      id: workRaw.reduce((prev, work) => (work.id > prev ? work.id : prev), 0) + 1,
      namework: newnameworkRef.current.value,
      typework: newtypeworkRef.current.value,
      detail: newdetailRef.current.value,
      role: newroleRef.current.value,
      datework: newdateworkRef.current.value,
      time: '09:00 - 18:00',
      customer: newcustomerRef.current.value
    };

    setWorkRaw([newWork, ...workRaw]);
    setCurPage(1);
    handleClose();
  };

  // Pagination
  const totalPages = Math.ceil(workRaw.length / itemsPerPage);
  const goToFirst = () => setCurPage(1);
  const goToLast = () => setCurPage(totalPages);
  const goToNext = () => setCurPage(prev => Math.min(prev + 1, totalPages));
  const goToPrev = () => setCurPage(prev => Math.max(prev - 1, 1));

  return (
    <div className="p-4" style={{ width: '100%', minHeight: '100vh', marginLeft: '14rem' }}>

      {/* Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>สร้างใบงาน</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>

            <Form.Group style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="mb-3">
              <Form.Label style={{ margin: 0 }}>ID:</Form.Label>
              <Form.Control
                type="text"
                value={workRaw.reduce((prev, work) => work.id > prev ? work.id : prev, 0) + 1}
                disabled
                ref={newIdRef}
                className="w-25"
              />
            </Form.Group>

            {/* ชื่องาน */}
            <Form.Group className="mb-3">
              <Form.Label>ชื่องาน</Form.Label>
              <Form.Control
                placeholder="ชื่องาน"
                ref={newnameworkRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* รายละเอียด */}
            <Form.Group className="mb-3">
              <Form.Label>รายละเอียดงาน</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                ref={newdetailRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* ลูกค้า */}
            <Form.Group className="mb-3">
              <Form.Label>ชื่อลูกค้า</Form.Label>
              <Form.Control
                placeholder="ชื่อลูกค้า"
                ref={newcustomerRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* เวลา + วันที่ */}
            <Form.Group className="mb-3 d-flex align-items-center">
              <Form.Label>เวลา :</Form.Label>
              <Form.Control
                type="time"
                className='w-25 mx-3'
              />
              <Form.Label>วันที่ : </Form.Label>
              <Form.Control
                type='date'
                className='w-25 mx-3'
                ref={newdateworkRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* ตำแหน่ง */}
            <Form.Group className="mb-3">
              <Form.Label>ตำแหน่ง</Form.Label>
              <Form.Control
                placeholder="ตำแหน่ง"
                ref={newroleRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* ประเภทงาน */}
            <Form.Group className="mb-3">
              <Form.Label>ประเภทงาน</Form.Label>
              <Form.Select
                ref={newtypeworkRef}
                onChange={checkFormValid}
              >
                <option value="">เลือกประเภท</option>
                <option value="งานไฟฟ้า">งานไฟฟ้า</option>
                <option value="งานประปา">งานประปา</option>
                <option value="งานทาสี">งานทาสี</option>
                <option value="งานแอร์">งานแอร์</option>
                <option value="งานหลังคา">งานหลังคา</option>
                <option value="งานช่างทั่วไป">งานช่างทั่วไป</option>
                <option value="งานลิฟต์">งานลิฟต์</option>
                <option value="งาน IT">งาน IT</option>
              </Form.Select>
            </Form.Group>

          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="primary" onClick={saveClicked} disabled={!formValid}>
            บันทึก
          </Button>
          <Button variant="secondary" onClick={handleClose}>
            ปิด
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Main Content */}
      <h1>Admin Work</h1>

      <div className='bg-secondary p-4 h-100' style={{ borderRadius: '10px' }}>
        <div className='d-flex justify-content-between align-items-center'>
          <Form.Control type="text" placeholder="Search" className='w-25' />
          <div className='d-flex gap-2 w-25'>
            <Form.Select>
              <option value="">ประเภททั้งหมด</option>
              <option value="งานไฟฟ้า">งานไฟฟ้า</option>
              <option value="งานประปา">งานประปา</option>
              <option value="งานทาสี">งานทาสี</option>
              <option value="งานแอร์">งานแอร์</option>
              <option value="งานหลังคา">งานหลังคา</option>
              <option value="งานช่างทั่วไป">งานช่างทั่วไป</option>
              <option value="งานลิฟต์">งานลิฟต์</option>
              <option value="งาน IT">งาน IT</option>
            </Form.Select>
            <Button variant="primary" className="w-75" onClick={handleShow}>
              สร้างใบงาน
            </Button>
          </div>
        </div>

        {/* ตารางงาน */}
        <div className='bg-white p-3 my-3' style={{ borderRadius: '10px', height: '70vh' }}>
          <table className='border-black m-2 p-5 text-center' style={{ width: '98%' }}>
            <thead>
              <tr>
                <th>ลำดับ</th>
                <th>ชื่องาน</th>
                <th>ประเภท</th>
                <th>รายละเอียด</th>
                <th>วัน/เดือน/ปี</th>
                <th>ตำแหน่ง</th>
                <th>จัดการ</th>
              </tr>
            </thead>

            <tbody className='border-black border-top mt-3'>
              {workRaw
                .filter((_, index) => index >= (curPage - 1) * itemsPerPage && index < curPage * itemsPerPage)
                .map((work) => (
                  <tr key={work.id} className='border-bottom'>
                    <td><Badge bg="secondary">{work.id}</Badge></td>
                    <td className='py-3'>{work.namework}</td>
                    <td>{work.typework}</td>
                    <td>{work.detail}</td>
                    <td>{work.datework}</td>
                    <td>{work.role}</td>
                    <td className="d-flex justify-content-center align-items-center gap-2 my-3">
                      <Button variant="success" size="sm">ส่ง</Button>

                      <Dropdown>
                        <Dropdown.Toggle variant="light" size="sm">
                          <i className="bi bi-three-dots-vertical"></i>
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item>
                            <i className="bi bi-pencil-square me-2"></i>
                            แก้ไข
                          </Dropdown.Item>
                          <Dropdown.Item className="text-danger" onClick={() => deleteClicked(work.id)}>
                            <i className="bi bi-trash me-2"></i>
                            ลบ
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="text-center mt-2">
          <Button variant="primary" onClick={goToFirst} disabled={curPage === 1}>First</Button>
          &nbsp;
          <Button variant="primary" onClick={goToPrev} disabled={curPage === 1}>Previous</Button>
          &nbsp;
          <span>{curPage} / {totalPages}</span>
          &nbsp;
          <Button variant="primary" onClick={goToNext} disabled={curPage === totalPages}>Next</Button>
          &nbsp;
          <Button variant="primary" onClick={goToLast} disabled={curPage === totalPages}>Last</Button>
        </div>
      </div>
    </div>
  );
};

export default AdminWork;
