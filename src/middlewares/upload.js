const multer = require('multer')
const crypto = require('crypto')
const path = require('path')

const allowedFiles = ['image/jpg', 'image/png', 'image/jpeg']

const fileFilter = (req, file, cb) => {
	if (!allowedFiles.includes(file.mimetype)) cb(null, false)
	cb(null, true)
}

const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, path.join(__dirname, '..', '..', '/uploads'))
	},
	filename: function (req, file, cb) {
		crypto.randomBytes(16, function (err, raw) {
			if (err) return cb(err)
			cb(null, `${raw.toString('hex')}.${file.mimetype.slice('6')}`)
		})
	},
})

const upload = multer({ fileFilter, storage })

module.exports = upload.array('images', 10)
