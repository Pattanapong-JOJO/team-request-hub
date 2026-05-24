const STORAGE_KEY = 'teamRequests';

const STATUS_FLOW = ['รอดำเนินการ', 'กำลังทำ', 'เสร็จแล้ว'];

const CATEGORIES = ['เอกสาร', 'IT', 'การเงิน', 'ขอลา', 'Training', 'อื่นๆ'];

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function getRequests() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveRequests(requests) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

function addRequest(name, detail, urgency, category = 'อื่นๆ') {
  const requests = getRequests();
  const request = {
    id: generateId(),
    name,
    detail,
    urgency,
    category,
    status: 'รอดำเนินการ',
    createdAt: new Date().toISOString(),
  };
  requests.unshift(request);
  saveRequests(requests);
  return request;
}

function updateStatus(id) {
  const requests = getRequests();
  const req = requests.find(r => r.id === id);
  if (!req) return null;
  const currentIndex = STATUS_FLOW.indexOf(req.status);
  if (currentIndex < STATUS_FLOW.length - 1) {
    req.status = STATUS_FLOW[currentIndex + 1];
  }
  saveRequests(requests);
  return req;
}

function cancelRequest(id) {
  const requests = getRequests();
  const req = requests.find(r => r.id === id);
  if (!req || req.status === 'ยกเลิก') return null;
  req.status = 'ยกเลิก';
  saveRequests(requests);
  return req;
}

function deleteRequest(id) {
  const requests = getRequests().filter(r => r.id !== id);
  saveRequests(requests);
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString('th-TH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getNextStatusLabel(currentStatus) {
  const index = STATUS_FLOW.indexOf(currentStatus);
  if (index === STATUS_FLOW.length - 1) return null;
  return STATUS_FLOW[index + 1];
}
