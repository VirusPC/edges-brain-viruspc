# NOTES

## 学习者偏好
- 中文；Tufte 风格、可打印；一课一个收获；每课要有源码引用和检索练习。
- 用途是面试：每块都要落到「可深改的点」和「和基座模型团队怎么对齐」。
- 本仓是公开仓：不写公司名、在职单位、面试进度等个人信息；MISSION 只写岗位类型。

## 课程计划
1. 0001 三家内核地图与 agent loop（已写）
2. 0002 上下文组装与压缩（已写）
3. 0003 子代理调度：隔离、回传、并发和工作树冲突（待写；速查已覆盖）
4. 0004 权限、沙箱与中断恢复（待写；速查已覆盖）
5. 0005 轨迹记录与数据回传：和基座模型团队对齐缺什么（待写；速查已覆盖）
6. 0006 总复习：白板默写五块加深改点，隔天复测

## 工作约定
- 课页源文件在本目录直接编辑。生成时用的展开源码引用宏、等长选项校验脚本放在仓外（/workspace/harness-runtime-src/authoring/build.py），重建时先 clone 三个仓并 checkout 到 RESOURCES 里的提交。
- reference/glossary.html 是课程用词约定；学习者能准确使用某个词后，才在 learning-records 里记录掌握。
- 后续课沿用 assets/ 里的 lesson.css、quiz.js（等长选项）、recall.js（先写再看）。
- 学习者已有 dsh 的两套课程（teaching/dsh、teaching/dsh-coding-agent-course），讲 dsh 时可以引用，不要重复。
