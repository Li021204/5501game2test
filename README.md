# Game2 部署说明

这是一个完整的Game2游戏部署包，可以直接部署到云端服务器。

## 文件结构

- `index.html` - 主页面文件
- `style.css` - 样式文件
- `script.js` - JavaScript逻辑文件
- `Game button/` - 按钮图片资源文件夹
- `酒图/` - 酒类图片资源文件夹
- `像素背景.png` - 像素背景图片
- `标题.png` - 标题图片
- `背景.png` - 背景图片
- `酒杯.png` - 酒杯装饰图片

## 部署方法

### 方法1: 静态网站托管

1. 将整个 `deploy-game2` 文件夹上传到你的静态网站托管服务（如GitHub Pages、Netlify、Vercel等）
2. 确保 `index.html` 在根目录
3. 访问你的网站URL即可

### 方法2: 传统Web服务器

1. 将 `deploy-game2` 文件夹中的所有文件上传到你的Web服务器根目录
2. 确保Web服务器配置正确（支持HTML、CSS、JS文件）
3. 通过浏览器访问你的域名即可

## 功能说明

- 通过选择口味（Flavor）和酒精度（Vol.）来推荐鸡尾酒
- 支持6种口味：Sweet、sour、bitter、spicy、salty、other
- 支持3种酒精度范围：5%-15%、15%-30%、30%-45%
- 显示推荐的鸡尾酒图片和详细制作说明

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 注意事项

- 确保所有图片资源路径正确
- 建议使用HTTPS协议部署
- 确保服务器支持中文文件名

