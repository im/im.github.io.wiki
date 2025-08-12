const fs = require('fs').promises;

/**
 * 读取图片并转成 base64 字符串
 * @param {string} imagePath 图片文件路径
 * @returns {Promise<string>} base64 编码字符串
 */
async function imageToBase64(imagePath) {
    try {
        const data = await fs.readFile(imagePath);
        return data.toString('base64');
    } catch (err) {
        throw new Error(`读取图片失败: ${err.message}`);
    }
}

// 使用示例
imageToBase64('./images/avatar.jpeg')
    .then(base64 => {
        console.log('Base64:', base64);
    })
    .catch(err => {
        console.error(err);
    });
