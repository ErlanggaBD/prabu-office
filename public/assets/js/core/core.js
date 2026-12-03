
const DEFAULT_LOGO = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCADaANkDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD0vxb4ufTZTYaeR9px+8kPOzPYD1rnI9E8VakguW+04bkGSbafyJ4pfDEC6t4xaa4G7azzkHuc8fkSPyr1UDjFetVqLB2pwim+rZ85QoSzJyrVZNRvZJHln/CKeKP+mn/gQP8AGj/hFPFH/TT/AMCB/jXqlFY/2lV7L7jp/sPD93955X/winij/pp/4ED/ABo/4RTxR/00/wDAgf416pRR/aVXsvuD+w8P3f3nlf8Awinij/pp/wCBA/xo/wCEU8Uf9NP/AAIH+NeqUUf2lV7L7g/sPD93955X/wAIp4o9JP8AwIH+NH/CKeKPR/8AwIH+Ndv4h8Vaf4diH2hjJOwykCfePv7D3rgrn4p6o8pNtZWsUfZX3OfzBH8qznnEoOzt9x34bhF4hc1NSt6k3/CKeKP9v/wIH+NH/CKeKPST/wACB/jVrSfilulWLVbNUUnmaAnC/VTz+v4V6Ha3UF7bpcW8iyROMq6nIIpwzac/hS+4yxPC6wztV5l8zzL/AIRTxR/00/8AAgf40f8ACKeKP+mn/gQP8a9Uoq/7Sq9l9xy/2Hh+7+88r/4RTxR/00/8CB/jR/winij/AKaf+BA/xr1Sij+0qvZfcH9h4fu/vPK/+EU8Uf8ATT/wIH+NH/CKeKP+mn/gQP8AGvVKKP7Sq9l9wf2Hh+7+88r/AOEU8Uf9NP8AwIH+NH/CKeKP+mn/AIED/GvVKKP7Sq9l9wf2Hh+7+88r/wCEU8Uf9NP/AAIH+NH/AAinij/pp/4ED/GvVKKP7Sq9l9wf2Hh+7+88r/4RTxR/00/8CB/jR/winij/AKaf+BA/xr1Sij+0qvZfcH9h4fu/vPK/+EU8Uekn/gQP8aa3hzxVaqZkE+VGf3dx838+a9WpKP7Sq9UvuD+w6HSUvvOB8MeMbg3i6bqxyzNsSVhhg391h+ld7vHrXmnxAsktdYguohsadMtj+8vf8iPyqX/hLL31H5VtUwarqNWkrX6HLRzKWElKhXd+XZ+RX8B/8jRL/wBcX/8AQlr1CvL/AAH/AMjRL/1xf/0Ja9QrHM/4/wAkdWQ/7r82FFFFeee0FFFFABVXULxNP0+4vJfuQxlz+AzVqsHxnG8nhHUlTqItxx6A5P6A1MnZNmlGKnUjF7No8S1HULjVdQmvbl90srZPsOwHsKq0UV5Dd3dn6ZCChFRjsgrvPhprckGqNpMjEw3ALRj+64GT+Yz+VcHW/wCCkeTxhpwjOCHJP0CnP6VpRk1NWOPM6UamFmpdFc92ooor1T87CiiigAooooAKKKKACiiigAooooAKKKKAPO/iT/x86f8A7r/zWubrpPiT/wAfOn/7r/zWubr6XBf7vE+FzX/fJ/L8jY8B/wDI0S/9cX/9CWvUK8v8B/8AI0S/9cX/APQlr1CvKzP+P8kfQZD/ALr82FFFFeee0FFFFACUyaFJ4XikUMjqVYHuDUlJQCdtUeC+JfD1x4e1N4JFY27EmGXsy+n1HesWvoy9sLXUbZre8gSaJuquM1yNx8MNEmlLRS3cCk/cSQED8wT+tcNTCu94n1mD4ggqajXTuuqPIa9S+HPhiWzDaxeRlJJF2wIw5Cnq349vb61uaV4E0TSpVmWBriZTlXnbdj8On6V0w6cVpRw/I+aRyZnnSxEPZUVZPdi0UUV1HzwUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB538Sf+PnT/wDdf+a1zddJ8Sf+PnT/APdf+a1zdfS4L/d4nwua/wC+T+X5Gx4D/wCRol/64v8A+hLXqFeX+A/+Rol/64v/AOhLXqFeVmf8f5I+gyH/AHX5sKKrXl9bafbme7mSKMfxMf0rFPjjQQf+Ppz9IX/wrjhSqTV4ps9OpiaNJ2nJI6Oiuc/4TnQf+ftv+/T/AOFH/Cc6D/z9t/36f/Cr+rVv5X9xn9ew386+86Oiuc/4TjQf+ftv+/T/AOFH/CcaD/z9t/36f/Cj6tW/lf3B9ew386+86Oiuc/4TjQf+ftv+/T/4Uf8ACcaD/wA/bf8Afp/8KX1at/K/uD69hv51950dFc5/wnGg/wDP23/fp/8ACj/hONB/5+2/79P/AIUfVq38r+4Pr2G/nX3nR0Vzn/CcaD/z9t/36f8Awo/4TjQf+ftv+/T/AOFP6tW/lf3B9ew386+86Oiuc/4TnQf+ftv+/L/4UDxvoJP/AB9sPrE/+FH1at/K/uD69hv51950VFZ1rr+lXrBbe/gdj0XeA35HmtEEHoaylGUdJKx0QqQmrxdxaKKKksKKKKACiiigAooooA87+JP/AB86f/uv/Na5uuk+JP8Ax86f/uv/ADWubr6XBf7vE+FzX/fJ/L8jY8B/8jRL/wBcX/8AQlr1CvL/AAH/AMjRL/1xf/0Ja9Qrysz/AI/yR9BkP+6/Nnl/xAvHm11LXcfLgjGF/wBo8k/liuSrpfHa7fFEp/vRof0rmq93BJLDxt2PlszlKWLnfuFFdfYeAri+sILpb6NFmjVwpjJxkZx1qz/wre5/6CMf/fo/41LzDDp2ci45TjJJNQOHoruP+Fb3H/QRj/79H/Gj/hW9x/0EY/8Av0f8aX9o4b+Yf9j43+T8jh6K7j/hW9x/0EY/+/R/xo/4Vvcf9BGP/v0f8aP7Rw38wf2Pjf5PyOHoruP+Fb3P/QQj/wC/R/xo/wCFb3P/AEEI/wDv2f8AGj+0cN/MH9j43+T8jh6K7f8A4Vvc/wDQQi/79n/Gj/hW91/0EIv+/Z/xo/tDDfzB/Y+N/k/I4iiu4/4Vvc/9BGP/AL9n/Go5PhzegHy72Fj2DKR/jR/aGG/mE8oxq+x+Rxda+meJtV0kgQXJeIceVL8y/wCI/DFS3/hHWdOUu9t5sY6tCd2Pw6/pWH9etbL2OIjbRo52sThJ31iz1vQPFlnrYETfuLv/AJ5MevuD3roa8FR2jdXRirqcqwOCD616d4Q8Uf2rF9ivGAvEHDdPMHr9fWvEx2X+y/eU9j6jK849u1SrfF37nW0UUV5R9AFFFFABRRRQB538Sf8Aj50//df+a1zddJ8Sf+PnT/8Adf8Amtc3X0uC/wB3ifC5r/vk/l+RseA/+Rol/wCuL/8AoS16hXl/gP8A5GiX/ri//oS16hXlZn/H+SPoMh/3X5s8p8e/8jM3/XJf61zFdP49/wCRmb/rkv8AWuYr3cH/ALvH0Plcx/3ufqe1eHv+Rd07/r3j/wDQRWnWZ4e/5F3Tv+vaP/0EVpV8rU+Nn32H/hR9ELRRmjNQbBRRmjNABRRmjNABRRRQAUUZooAQiuZ8R+ELXV0ae2VYLwDIYDCuf9r/AB/nXT0laUqs6cuaDszGvh6deDhUV0eDzwS207wTIUljYqynsadbXMtndR3MDlJY2DKR613XxB0ZTGmqwrhlISbA6jsf6fiK8/r6nDVo4ilzP5nwONw0sHiHC+2qPbtH1GPVdLgvUGPMXkeh6Efnmr9effDm/wAPd6ex64mQY/Bv/Za9Ar5rFUfY1XA+3wGJ+sYeNTqLRRRXOdoUUUUAed/En/j50/8A3X/mtc3XSfEn/j50/wD3X/mtc3X0uC/3eJ8Lmv8Avk/l+RseA/8AkaJf+uL/APoS16hXl/gP/kaJf+uL/wDoS16hXlZn/H+SPoMh/wB1+bPKfHv/ACMzf9cV/rXMV2vxC0ydb+LUVQtA0YR2A+6QTjP1z+lcVXt4GcZYeNj5jNKco4ud1uzdtvF2s2ltHbxXKiKJQqgxqcADAqX/AITjXf8An5T/AL9rXO0Vo8LQbvyoyWOxSVlNnR/8Jxrv/Pyn/fsUf8Jxrv8Az8p/37Fc5RS+qYf+VD+v4v8Anf3nR/8ACca7/wA/Kf8AfsUf8Jxrv/Pyn/fsVzlFH1TD/wAqF9fxf87+86L/AITjXf8An5T/AL9rR/wm+u/8/Kf9+1rnaKPqmH/lQfX8X/O/vOi/4TfXf+fpP+/a0n/Cb69/z9J/37X/AArnqKPquH/lQfX8X/O/vOgPjXXs/wDH4P8Av0v+FXNP8fanBcqbzZcQZ+YBQrAe2K5Opbe3lurhILeNpJXOFVRyameEw/K7xRpSx+MU1yzbZ7nbzx3NvHPEwaORQykdwealqlpVo1hpVrasctFEqE+pAq5Xykkk3Y+/ptuCctzP122F3od7CQDuhbH1A4rxOvctSkWHTLqVuAsTE/ka8Nr3Mnb5ZI+V4kS54PrqdD4JmaLxVaqvAlDo302k/wAwK9bryDwcN3iyx+rn/wAcNewVy5sv369Dv4eb+rP1CiiivMPeCiiigDzv4k/8fOn/AO6/81rm66T4k/8AHzp/+6/81rm6+lwX+7xPhc1/3yfy/I2PAf8AyNEv/XF//Qlr1CvL/Af/ACNEv/XF/wD0Ja9Qrysz/j/JH0GQ/wC6/NjWVWGCAQexqg2haS7Fm020Zj1JhX/CtGiuBSa2Z68oRl8SuZv/AAj+j/8AQLs/+/C/4U4aHpQ/5h1p/wB+V/wrQop88u4vY0/5UUP7E0r/AKB1r/35X/Cj+xNK/wCgda/9+V/wq/RRzy7h7Gn/ACoof2Hpf/QOtf8Avyv+FH9h6X/0DrX/AL8r/hV+ijnl3D2NP+VFD+w9L/6B1r/35X/Cj+w9L/6B1r/35X/Cr9FHPLuL2NP+VFD+w9L/AOgda/8Aflf8KP7D0r/oHWv/AH5X/Cr9FHPLuHsaf8qM06BpB66ZZ/8Afhf8Ks21hZ2efs1rDDnr5aBf5VZooc5PRsapQTukhKWg1Vvb230+0kubmURxIMkmkk27IqUlFXlsYXjnUlstBeAN+9uj5aj2/i/Tj8a8prU17WZdc1J7l8rGPliQ/wAK/wCNZdfU4HD+wpWe71Z8DmuM+tYhuOy0R1/w9tDLrU9yQCkMWPozHj9Aa9NrnvB2knS9DQyrtnnPmOD1Geg/L9c10NeBjqqq13JbH12VYd0MLGL3eotFFFch6QUUUUAed/En/j50/wD3X/mtc3XSfEn/AI+dP/3X/mtc3X0uC/3eJ8Lmv++T+X5Gx4D/AORol/64v/6EteoV5f4D/wCRol/64v8A+hLXqFeVmf8AH+SPoMh/3X5sKKKK889oKKKY7bY2b0GaBN2Vyvd6nZWGPtd1DDu6B3AzUlvdQXcQlt5o5Yz/ABIwYfpXiV/fTajfS3c7FnkbPJ6DsB7CtrwVfzWniKCFXPk3GUkTseCQfrmvWqZW4Uefm13PnaOfe0xCp8vut2PWqKKK8k+jEoorO167ksNDvLmI4kSMlT6HsacYuUlFdSKk1CDm9kPutZ02yk8u5vYIn/us4z+VV/8AhKNF/wCglb/991427vI7O7FnY5ZmOST602vdjk8LayPlJ8R1L+7BWPZv+En0X/oJW/8A33TH8WaHGOdRhP8Au5P8q8coqv7Ip/zMn/WOt/KvxPTNR+IOnwKVso5LmTsSNi/rz+lcHq2tX2tTiW7lyB92NeFX6D+vWs+jqa66GCo0NUte7PNxWZ4jFe7J6dkFdV4O8Ntqd2t9cp/ocTZAYf6xh2+g7/l60/w74KuNQdLnUFaC16hDw8n+A/z716XBBFbQpDCipGgwqqMACuLH5gknTpvXqz08pyiUpKtWVktl3JBxxS0UV4J9eFFFFABRRRQB538Sf+PnT/8Adf8Amtc3XSfEn/j50/8A3X/mtc3X0uC/3eJ8Lmv++T+X5Gx4D/5GiX/ri/8A6EteoV5f4D/5GiX/AK4v/wChLXqFeVmf8f5I+gyH/dfmwooorzz2gqOf/USf7pqSo5/9Q/8AummtyZ/Czwatjwr/AMjPYf8AXQ/yNY9bHhX/AJGew/66H+Rr6+v/AAJeh+c4X/eoeq/M9l7UUdqK+PP0gKxPF/8AyK19/uD+YrbrE8Xf8ivff7g/mK1ofxY+qOfF/wC7z9H+R47WhpGj3OtXbW1q0YdU3kyEgYyB2B9az6674ef8h2cf9O5/9CWvqsVUlToynHdHwGBoxrYiNOezGf8ACvtY/wCelp/323/xNL/wr3WD/wAtbT/vtv8A4mvTndY0LOQqqMkk9BVW21XT7yQx217bzPjO2OVWP6GvA/tTEdz69cP4V6pM4q1+G7nabvUAP7yRR/yJP9K6bS/CmlaUyvFB5ky9JZTub8Ow/AVcXWtMefyF1C1Mu7bsEy5z6YzVme7t7by/Pnji8xgib2A3MegGep9q56mNrVVaUjro5Vh6DvGGpN7UtVbvULOxVTd3UMAb7pkcLn6ZpE1GyeBZ1u4GhZgiuJBgsTgDPrmua538krXsWqWoXuIUnjhaVBLICUQsMsB1IHfGR+dS0yWrC0UUUAFFFFAHnfxJ/wCPnT/91/5rXN10nxJ/4+dP/wB1/wCa1zdfS4L/AHeJ8Lmv++T+X5Gx4D/5GiX/AK4v/wChLXqFeX+A/wDkaJf+uL/+hLXqFeVmf8f5I+gyH/dfmwooorzz2gqOb/VP9DUlMl/1T/Q01uTP4WeC1seFf+RnsP8Arof5Gsetjwr/AMjPYf8AXT+hr6+v/Al6H5zhf96h6r8z2XtRR2or48/SArF8WDPhi+/65/1rarE8XMF8L3xP9zH6itaH8WPqjnxf+7z9H+R47XXfDz/kPzf9e7f+hLXI113w8H/E+mP/AE7n/wBCWvpsf/u8j4XKv98h6na+Lf8AkT9Z/wCvKb/0A1w3hzw3f38Hh2/SwsbGC1RZWuYnzNONnQgKOvfJPWvSr5rRbKb7cYhalSsvnY2FTwQc8YNUbHVtCVIbKyv7LaqhI4YpV4AHAABr4+UFKSbP0+hiJ06TjBfP5WPIBaufCSNPYWUdlcXrRyansLSwfvOpGBx2zmtvxrOdZ119MjgvrmPTLPKPaxu5W5cAoWx2AHX3Nd1Hc+FpLQ6XFPpjQTMQbdZEIdmPTb3JNXbMaPZw3U1obSKJXP2h4yoVWUAHcexAA69KzVHS1zulmHv8/I7q9vnb9NDzrUtRk8Sz+DLqKG1lnlW4V4roHy96oAwPBPUHH4Vlyj7EmrQzJBE9vqtpNMLU/wCjxqem30PrmvT30nwzeNFbPaadMz7riOMqjFgxGXA9DxzUsGm6Bb2N3aQW1glsDi5iRFCg4z846dMdaHSb1v8A1YmOPhBJKDt2/wC3r/8AAMTUpo7n4keHkhcO0NvPJIFOdqkAAn2Jrs6wdBtvDMMkraGuniTGJDbFScehI7Vs29zBdwia3mSWMkgOjAjIODyPetoLd9zz8RJS5Uk7RVtfVv8AUlpaoNrOmJeiza/thc5x5JlXfn6ZzUt5qNnp8YkvLqG3QnAaVwoz+NVdGHJLaxaoqmNTsTaLdi8g+zMQFl8wbSScAZ6deKt0ITTW5558Sf8Aj50//df+a1zddJ8Sf+PnT/8Adf8Amtc3X02C/wB3ifCZr/vk/l+RseA/+Rol/wCuL/8AoS16hXl/gP8A5GiX/ri//oS16hXlZn/H+SPoMh/3X5sKKKK889oKa33SPanUUCep4TeQG1vri3P/ACykZPyOKdp90bHUba6Gf3UiucdwDyK6Xx7pDWmqDUI1/c3PDH0cD+o5/A1yNfXUJxr0U+6PzrFUpYXEtdnoe8W80dzBHNEweN1DKw7g1JXlPhvxfPoqi2nQz2eeFB+ZPp7e1dxb+MdDnQN9tVDjJWRSuPbpXztfA1aUrJXR9ng81w9eCbkk+zN6uS8f6gkGhizyDJcuMDPIVTkn8wPzp2pePdLtoj9kL3UvYKpVR9Sf6ZrznUtSudWvXurt90jcADoo9B6CunA4GpKopzVkjizXNaUaTpUndsqV3Hw4ty15e3GPlVFQH6nP9BXD4JOBzXsHhTSDpGhxRyLieX95L7E9vwGBXoZpVUKPL1Z4+RYd1MSp9Imvc20N3bvBcRJLE4wyOoYH6g1wHhbStPGo+J3Flbh7a8dYWEQzGNvReOPwr0KSRIo2kkZUjUFmZjgADuaz7aTSI5v9GktFk1DMw2MuZ+Blh/e4xzXy0optM/QqFaVOEoq+v+dzzzwLZztpWlzGHQzDnO6RD9o+8e/970rF2X2zVJ7iIy+HbfW5HvYY2w0mWGSfVV+U4759sj0ttI8IWUkszWWkwvaMpkYxxqYieVyf4c8Yq7pz6DewXUGnPYTxysXuEhKMHLdSwHXPv1rL2WiVzueP/eSqqF7/AIenn5nBa9BPeeOrW60KRfNtdJW5tQn3ZFEmNn0KsR+VZEuojVNM1G9Ikj0251qA3wOQViKjcG9t2BXp8dx4bsNSjt0m06C9jjFukYdFkCdQgHXHTirCWujRT3GnpFZrLdAzTW4C5kB4LMvcHpmm6V3e4RxyhFRcHpaz8r3OP1eHTLXxb4bGhpbx3bs4kW3wA0G3ktjtxxn3qbwJepH4C8qKeMXW6fy0LDJbe2OK37W38L6GJ7m2XTbPa/kyyLsTa3B2E9j0OKr2dl4MurhprKDRpZof3rNEsZKYP3iR05701BqV7mUsRGVLkabStr6X/wAzi7a30B/hTcXNwtudQ8uQySyY84XGTjJ65zj8Ks6SGufE0Q8QxJNerpMLWUV0cBm2/vM5GA27g8ZxXX2tn4S1TUHvLSLS7m6jO95IgjsD/eOO/vVzUYNB1bTVu9QWyubJBvWaXayAeoY8CkqfW5csYrtWfvX+V7bfceZX88B8Oa3aQ6dHZNFqFu0iQ3Hmx7mI+7wAOnIHevY1+4v0rMt9H0Z9MS3t7K0Ni5EqpHGuxj1DccHtzWp0xWkIOOrOXFYiNVKMVazf5L/I88+JP/Hzp/8Auv8AzWubrpPiT/x86f8A7r/zWubr6nBf7vE/Oc1/3yfy/I2PAf8AyNEn/XF//Qlr0+vLvBDiDxa8chwzI6Ae4IP9DXqVeVmf8f5I+gyL/dbebCiiivPPaCiiigCpqNhBqdjLaXK7o5Bg+oPYivJNd8PXehXJWVS8DH93MBw319D7V7LUc8EVzE0U0ayRsMMrDINdmExk8O9NV2PMzDLaeMj2kup4PRXpWo/D2xuHL2U72pP8JG9fw5z+tYj/AA71UMQlxasOxLMP6V7kMyw8lq7HytXJsXTdlG/ochR34rtLb4c3rt/pN7DGv/TNSx/XFdTpHhHS9JYSrGZpxyJJeSPoOg/nUVczoQXu6s0oZHiqj99cqOe8IeEnEqalqMZXb80MLDnP94j+Qr0CjgUV4FevOvPmkfX4TCU8LT9nAyPFX/Ipax/15Tf+gGvNP7OutRl8LiwlMV7Bo/n27Z43qVwD7HJH416/LGk0TRSorxuCrKwyGB6gioItNsoHheK1hRoI/KiKoAUTj5R6DgcVyTp8zPWw2K9gnZa/8Cx45fakdY0XxffPC0LyTWQkjbqjLtVh+BBrpb+PT4fG+gjw+tuty0Vx9oFqAAV2fLv29s9M967l9F0yVblXsLZluiGnBiUiUjoW45/GlsdF0zTGZrCwtrZmGGMMSpn64FQqL6v+r3OueY038Mbb6dNYpa/dc8ysI/DzfC+6kvRbnUdspmaXHnefk4685zjFVvsmsXHiCwvIGf8Atey0WG4CN/y1IYhkb6gkfWvUZPDujTX322TTLRrrO7zWhUtn1zjrVwWdqLs3Ygj+0FPLMu0btuc7c+me1Hsb6MX9oqLcoq977+fT0PFp7xdT8PzXkQVVuPEiOFmHyjKDhvb1rq7qCEeGNXTUbjSoYXhVTJpcRLqN3VhnkZx+tdo+haTLBLBJp1q0MspmkRoVIZz/ABEY5PvTbXw9o1kZDa6XZwmRCj+XCq7lPUHA5HtTVJrcmeOg7cqas7/l/kcFYSPY+I7S1vItOuZZrGVLe8sCUIjC5/eIOMHHHb0rOS+M3grwzoaQT3C3BM9zFAu9zCjk4x6Fsc+xr1Cx0HSdNd3stOtbdpBhjFEqkj04HSpLbSdPtJI5LeygieOPykZIwCqZztB9M84peyfcbx9Pfl2/NX+7f8DmPh1qDtplzo86SxzadKUVJhh/KblMj6cfhXaVAlpbRXUt0kEazygLJIFG5gOgJ74qetoRcVY4MRUVWo5pWv8A0zzz4k/8fWn/AO6/81rm66H4jyo1/ZRA/MsbMR7EjH8jWP8A2fdf88mr6fBtLDxufAZnFyxlS3l+RqeK9Du9I1b+2LAN5TP5hZBkxP3z7H/61WrT4jlYVW7sN0g6tG+AfwPT8679wCpBGRivP/EFjZx3p2WsC5wTtjArgw044lKFWN7dT1cbTqYGbqYeVlLddCz/AMLItv8AoHzf99ij/hZFt/0D5f8AvsVg/Zbf/n3i/wC+BR9lt/8An3i/74Fdf1HD/wAv4nn/ANr4z+b8Eb3/AAsi2/6B83/fYo/4WRbf9A+b/vsVg/Zbf/n3i/74FH2W3/594v8AvgUfUcP/AC/iH9r4z+b8Eb3/AAsi2/6B83/fYo/4WRbf9A+b/vsVg/Zbf/n3i/74FH2W3/594v8AvgUfUcP/AC/iH9rYz+f8Eb3/AAsi2/6B8v8A32KP+FkW3/QPl/77FYP2W3/594v++BR9lt/+feL/AL4FH1HD/wAv4h/a+M/m/BG9/wALItv+gfL/AN9ij/hZFt/0D5v++xWD9lt/+feL/vgUfZbf/n3i/wC+BR9Rw/8AL+If2vjP5vwRvf8ACyLX/oHzf99ij/hZFt/0D5v++xWD9lt/+feL/vgUfZbf/n3i/wC+BR9Rw/8AL+If2tjP5/wRvf8ACyLb/oHy/wDfYo/4WRbf9A+X/vsVg/Zbf/n3i/74FH2W3/594v8AvgUfUcP/AC/iH9r4z+b8Eb3/AAsi2/6B83/fYo/4WRbf9A+b/vsVg/Zbf/n3i/74FH2W3/594v8AvgUfUcP/AC/iH9rYz+f8Eb3/AAsi2/6B83/fYo/4WRbf9A+X/vsVg/Zbf/n3i/74FH2W3/594v8AvgUfUcP/AC/iH9r4z+b8Eb3/AAsi2/6B8v8A32KP+FkW3/QPl/77FYP2W3/594v++BR9lt/+feL/AL4FH1HD/wAv4h/a+M/m/BG9/wALItv+gfN/32KP+FkW3/QPm/77FYP2W3/594v++BR9lt/+feL/AL4FH1HD/wAv4h/a2M/n/BG9/wALItv+gfN/32Kjn+JCeWfI09t+OC8gAH5Vi/Zbf/n3i/74FXtJsbSS+jV7WBgezRg0pYPDxV+X8QjmuMm+Xn38kVNI0y/8W62b+9B+zbsyPjCkDoi/y/8Ar16d9mj/ALo/KlgRUiVUUKoGAAMAVLXk4nESqS7JaJH0eCwMKMLv3m9W2f/Z";
const DOCS = [
  {k:'SPH', label:'SPH'},
  {k:'INV', label:'Invoice'}, {k:'INVDP', label:'Invoice Down Payment'}, {k:'INVLU', label:'Invoice Pelunasan'},
  {k:'KWT', label:'Kwitansi'}, {k:'KWTDP', label:'Kwitansi Down Payment'}, {k:'KWTLU', label:'Kwitansi Pelunasan'},
  {k:'SJ', label:'Surat Jalan'}, {k:'BAST', label:'BAST'}, {k:'GAR', label:'Surat Garansi'}, {k:'TAG', label:'Surat Penagihan'}
];
const BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const HARI = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];

// ---------- storage ----------
// MySQL sumber utama. localStorage/cache dipakai supaya UI tetap responsif.
const MEM = {};
let DB = null;
function lsGet(k){ try{ const v = localStorage.getItem('prabu.'+k); return v ? JSON.parse(v) : undefined; }catch(e){ return undefined; } }
function lsSet(k, v){ try{ if(v!==undefined) localStorage.setItem('prabu.'+k, JSON.stringify(v)); }catch(e){} }
['settings','counters','history'].forEach(k => { const v = lsGet(k); if(v!==undefined) MEM[k]=v; });
function load(k, d){ return k in MEM ? JSON.parse(JSON.stringify(MEM[k])) : d; }
function store(k, v){
  MEM[k] = JSON.parse(JSON.stringify(v)); lsSet(k, v);
  if(window.PrabuCloud && k !== 'history') window.PrabuCloud.queue(k, v);
  return true;
}
function dbPutTx(tx, allocate){
  const copy = JSON.parse(JSON.stringify(tx));
  if(copy.poFileId || (window.PrabuCloud && PrabuCloud.lastPoFileId)) copy.poFileId = copy.poFileId || PrabuCloud.lastPoFileId;
  return PrabuCloud.api('tx.save', {tx:copy, allocate: allocate !== false}).then(function(res){
    if(res.tx){
      T.nums = res.tx.nums;
      C = Object.assign({}, res.counters || C);
      lsSet('counters', C);
      if(res.tx.poFileId) PrabuCloud.lastPoFileId = res.tx.poFileId;
      fillForm();
    }
    const msg = document.getElementById('saveMsg');
    if(msg) msg.textContent = 'Tersimpan di MySQL.';
    setSync('Tersimpan di MySQL', true);
    return res;
  }).catch(function(e){
    const text = 'Gagal simpan MySQL: '+((e && e.message) || e);
    const msg = document.getElementById('saveMsg');
    if(msg) msg.textContent = text;
    setSync(text, false);
    throw e;
  });
}
function dbDelTx(id){
  return PrabuCloud.api('tx.delete', {id:id}).catch(function(e){ setSync('Gagal hapus MySQL: '+((e&&e.message)||e), false); });
}
function setSync(txt, ok){ const el = document.getElementById('syncState'); el.textContent = txt; el.className = ok ? 'ok' : ''; }
async function hydrate(){
  setSync('Memuat dari MySQL…', false);
  try{
    const boot = await PrabuCloud.bootstrap();
    if(boot.settings !== undefined) MEM.settings = boot.settings;
    if(boot.counters !== undefined) MEM.counters = boot.counters;
    if(Array.isArray(boot.history)) MEM.history = boot.history;
    try{
      if(boot.officeSettings) localStorage.setItem('po_s', JSON.stringify(boot.officeSettings));
      if(Array.isArray(boot.invoiceEntries)) localStorage.setItem('po_d', JSON.stringify(boot.invoiceEntries));
      if(boot.taxDone) localStorage.setItem('po_t', JSON.stringify(boot.taxDone));
      if(boot.ui) Object.keys(boot.ui).forEach(k => { if(boot.ui[k]!==null) localStorage.setItem(k, boot.ui[k]); });
    }catch(e){}
    const theme = boot.ui && boot.ui['prabu.theme'];
    if(theme){
      try{ localStorage.setItem('prabu.theme', theme); }catch(e){}
      if(window.PrabuThemeApply) window.PrabuThemeApply(theme);
    }
    lsSet('settings', MEM.settings); lsSet('counters', MEM.counters); lsSet('history', MEM.history);
    S = Object.assign({}, DEFAULT_SET, load('settings', {}));
    C = Object.assign({SPH:17, INV:1, INVDP:1, INVLU:1, KWT:1, KWTDP:1, KWTLU:1, SJ:1, BAST:1, GAR:11, TAG:22}, load('counters', {}));
    document.getElementById('hdrLogo').src = logo();
    if(!T.id && T.numsAuto) DOCS.forEach(d => T.nums[d.k] = makeNum(d.k));
    fillForm(); render();
    setSync('Tersimpan di MySQL', true);
  }catch(e){
    setSync('Gagal memuat MySQL: '+((e&&e.message)||e), false);
  }finally{
    PrabuCloud.markReady();
  }
}

const DEFAULT_SET = {
  name:'CV. Prabu Teknologi Indonesia', addr1:'Jalan Pasirluyu No 220/205a', addr2:'Kota Bandung, Jawa Barat 40254',
  phone:'085830318655', email:'prabuteknologiindonesia@gmail.com', npwp:'', city:'Bandung',
  signer:'Teguh Rizki Permana', signerTitle:'Direktur',
  bank:'BCA 7751504300 - CV. Prabu Teknologi Indonesia',
  numFmt:'{no}/{kode}/PTI-{klien}/{bulan}/{tahun}', pad:3, logo:'', color:'#0aa4e8',
  tagline:'Research and Development Engineering', phone2:'',
  fmt_GAR:'{no}/SRT/PTI-{klien}/{bulan}/{tahun4}', fmt_TAG:'{no}/PTI/{bulan}/{tahun4}'
};
const DEFAULT_ATT = 'Kwitansi + materai\nInvoice\nSurat Penawaran Harga\nBAST\nFaktur Pajak\nLaporan Penyelesaian Pekerjaan dan Permintaan Pembayaran (disertai dokumentasi berupa foto pelaksanaan pekerjaan)';
let S = Object.assign({}, DEFAULT_SET, load('settings', {}));
let C = Object.assign({SPH:17, INV:1, INVDP:1, INVLU:1, KWT:1, KWTDP:1, KWTLU:1, SJ:1, BAST:1, GAR:11, TAG:22}, load('counters', {}));
let T; // current transaction
let cur = 'SPH';

function isoLocal(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function today(){ return isoLocal(new Date()); }
function addDays(iso, n){ const d=new Date(iso+'T00:00:00'); if(isNaN(d)) return ''; d.setDate(d.getDate()+n); return isoLocal(d); }
function bastDue(iso, days){ const d=new Date(String(iso||'')+'T00:00:00'); if(isNaN(d)) return ''; d.setDate(d.getDate()+Math.max(0, Math.round(Number(days)||0))); return isoLocal(d); }
function topDaysFrom(term){
  const s=String(term||'');
  const m=s.match(/(?:TOP|Net\s*|N\s*)?\s*(\d{1,3})\s*(?:hari|days?|d\b)/i) || s.match(/(?:TOP|Net|N)\s*[:.]?\s*(\d{1,3})/i);
  return m ? Math.max(0, Math.min(365, +m[1])) : 30;
}
function blankTx(){
  const t = today();
  return { id:null, poNo:'', poDate:'', clientName:'', clientCode:'', clientPhone:'', picName:'', picTitle:'', salut:'Bapak',
    clientAddr:'', docDate:t, items:[{desc:'',qty:1,unit:'pcs',price:0,disc:0}], ppn:11, subject:'', delivery:'Indent 2 Week',
    payTerm:'Down Payment 0%. 100% After Delivery', dueDate:addDays(t,30), kwFor:'', bastDate:'', topDays:30, vehicle:'', driver:'', nums:{}, numsAuto:true, shipDate:'', notes:'', billMode:'full', dpPct:30, materai:true, chatText:'',
    work:'', location:'', garDays:360, tagLamp:'1 (Satu) Berkas', tagDate:'', tagTo:'', tagPerihal:'', tagAtt:DEFAULT_ATT };
}

// ---------- helpers ----------
const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = n => (Math.round(Number(n)||0)).toLocaleString('id-ID');
function fdate(iso){ if(!iso) return ''; const d=new Date(iso+'T00:00:00'); if(isNaN(d)) return iso; return d.getDate()+' '+BULAN[d.getMonth()]+' '+d.getFullYear(); }
function hari(iso){ const d=new Date(iso+'T00:00:00'); return isNaN(d)?'':HARI[d.getDay()]; }
function terbilang(n){
  n = Math.floor(Math.abs(n));
  const s=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
  const f = x => {
    if(x<12) return s[x];
    if(x<20) return f(x-10)+' belas';
    if(x<100) return f(Math.floor(x/10))+' puluh '+f(x%10);
    if(x<200) return 'seratus '+f(x-100);
    if(x<1000) return f(Math.floor(x/100))+' ratus '+f(x%100);
    if(x<2000) return 'seribu '+f(x-1000);
    if(x<1e6) return f(Math.floor(x/1000))+' ribu '+f(x%1000);
    if(x<1e9) return f(Math.floor(x/1e6))+' juta '+f(x%1e6);
    if(x<1e12) return f(Math.floor(x/1e9))+' miliar '+f(x%1e9);
    return f(Math.floor(x/1e12))+' triliun '+f(x%1e12);
  };
  const r = n===0 ? 'nol' : f(n).replace(/\s+/g,' ').trim();
  return r.charAt(0).toUpperCase()+r.slice(1)+' rupiah';
}
function terbilangTitle(n){ return terbilang(n).split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' '); }
function workName(){ return T.work || T.subject || (T.items[0] && T.items[0].desc) || ''; }
function locName(){ return T.location || T.clientName || ''; }
function tagToTxt(){ return T.tagTo || [T.picTitle || (T.picName ? (T.salut==='Ibu'?'Ibu ':'Bapak ')+T.picName : ''), T.clientName, T.clientAddr].filter(Boolean).join('\n'); }
function tagPerihalTxt(){ return T.tagPerihal || ['Permohonan Pembayaran', workName(), locName()].filter(Boolean).join('\n'); }
function refreshPlaceholders(){
  const ph = {f_work: T.subject || (T.items[0] && T.items[0].desc) || '', f_location: T.clientName || '', f_tagTo: T.tagTo ? '' : tagToTxt(), f_tagPerihal: T.tagPerihal ? '' : tagPerihalTxt()};
  Object.keys(ph).forEach(id => { const el = document.getElementById(id); if(el) el.placeholder = ph[id] ? 'Otomatis: '+ph[id].replace(/\n/g,' / ') : ''; });
}
function initials(name){
  const w = String(name).replace(/\b(PT|CV|PD|UD|TBK|Persero)\b\.?/gi,' ').replace(/[^A-Za-z\s]/g,' ').trim().split(/\s+/).filter(Boolean);
  return w.map(x=>x[0].toUpperCase()).join('').slice(0,4);
}
function totals(modeOverride){
  let sub = 0;
  T.items.forEach(i => { sub += lineAmt(i); });
  const ppn = Math.round(sub * (Number(T.ppn)||0) / 100);
  const grand = sub+ppn, dpPct = Number(T.dpPct)||0;
  const mode = modeOverride || (dpPct>0 ? (T.billMode||'full') : 'full');
  const dp = Math.round(grand*dpPct/100);
  return {sub, ppn, grand, dpPct, mode, dp, rest:grand-dp, due: mode==='dp' ? dp : mode==='lunas' ? grand-dp : grand};
}
function lineAmt(i){ return (Number(i.qty)||0) * (Number(i.price)||0) * (1 - (Number(i.disc)||0)/100); }
function makeNum(k){
  const d = new Date(((k==='TAG'&&T.tagDate)||T.docDate||today())+'T00:00:00');
  const f = (S['fmt_'+k] || S.numFmt);
  return f.replace('{tahun4}', String(d.getFullYear())).replace('{no}', String(C[k]).padStart(Number(S.pad)||1,'0')).replace('{kode}',k)
    .replace('{klien}', T.clientCode || 'XXX').replace('{bulan}', ROMAN[d.getMonth()]).replace('{tahun}', String(d.getFullYear()).slice(2));
}
function regenNumbers(){ DOCS.forEach(d => T.nums[d.k] = makeNum(d.k)); T.numsAuto = true; fillForm(); render(); }

// ---------- form binding ----------
function fillForm(){
  document.querySelectorAll('[data-f]').forEach(el => { if(el.type==='checkbox') el.checked = T[el.dataset.f]!==false; else el.value = T[el.dataset.f] ?? (el.dataset.f==='billMode'?'full':''); });
  document.querySelectorAll('[data-n]').forEach(el => { el.value = T.nums[el.dataset.n] ?? ''; });
  renderItems();
}
document.querySelectorAll('[data-f]').forEach(el => el.addEventListener('input', () => {
  T[el.dataset.f] = el.type==='checkbox' ? el.checked : el.value;
  if(el.dataset.f==='clientName' && !T.codeTouched){ T.clientCode = initials(el.value); document.querySelector('[data-f=clientCode]').value = T.clientCode; }
  if(el.dataset.f==='clientCode') T.codeTouched = true;
  if(T.numsAuto && !T.id && ['clientName','clientCode','docDate'].includes(el.dataset.f)){ DOCS.forEach(d=>T.nums[d.k]=makeNum(d.k)); document.querySelectorAll('[data-n]').forEach(e=>e.value=T.nums[e.dataset.n]); }
  render();
}));
document.querySelectorAll('[data-n]').forEach(el => el.addEventListener('input', () => { T.nums[el.dataset.n] = el.value; T.numsAuto=false; render(); }));

function renderItems(){
  const tb = document.getElementById('itemsBody');
  tb.innerHTML = T.items.map((it,i) => `<tr>
    <td><input data-i="${i}" data-k="desc" value="${esc(it.desc)}"><input class="sn" data-i="${i}" data-k="sn" placeholder="SN (opsional)" value="${esc(it.sn||'')}"></td>
    <td data-l="Qty"><input data-i="${i}" data-k="qty" type="number" step="any" value="${esc(it.qty)}" style="width:56px"></td>
    <td data-l="Satuan"><input data-i="${i}" data-k="unit" value="${esc(it.unit)}" style="width:56px"></td>
    <td data-l="Harga satuan"><input data-i="${i}" data-k="price" type="number" step="any" value="${esc(it.price)}"></td>
    <td data-l="Disc %"><input data-i="${i}" data-k="disc" type="number" step="any" value="${esc(it.disc)}" style="width:50px"></td>
    <td><button class="sm" type="button" onclick="delItem(${i})" title="Hapus baris" aria-label="Hapus baris">✕ Hapus</button></td></tr>`).join('');
  tb.querySelectorAll('input').forEach(el => el.addEventListener('input', () => { T.items[el.dataset.i][el.dataset.k] = el.value; render(); }));
}
function addItem(){ T.items.push({desc:'',qty:1,unit:'pcs',price:0,disc:0}); renderItems(); render(); }
function delItem(i){ T.items.splice(i,1); if(!T.items.length) T.items.push({desc:'',qty:1,unit:'pcs',price:0,disc:0}); renderItems(); render(); }

// ---------- document templates ----------
function logo(){ return S.logo || DEFAULT_LOGO; }
function head(title, rows){
  return `<div class="dh"><div class="co"><img src="${logo()}"><div><b>${esc(S.name)}</b><br>${esc(S.addr1)}<br>${esc(S.addr2)}<br>Nomor Handphone: ${esc(S.phone)}<br>e-mail: ${esc(S.email)}${S.npwp?'<br>NPWP: '+esc(S.npwp):''}</div></div>
  <div class="meta"><div class="t">${title}</div><table><colgroup><col style="width:26mm"><col></colgroup>${rows.map(r=>`<tr><td>${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</table></div></div><div class="bar" style="background:${esc(S.color||'#0aa4e8')}"></div>`;
}
function toBox(){
  return `<div class="to">Kepada:<br><b>${esc(T.clientName)}</b>${T.clientAddr?'<br>'+esc(T.clientAddr).replace(/\n/g,'<br>'):''}${T.picName?'<br>'+esc(T.salut==='Ibu'?'Ibu':'Bpk.')+' '+esc(T.picName):''}${T.clientPhone?'<br>Hp: '+esc(T.clientPhone):''}</div>`;
}
function noteLines(){ return String(T.notes||'').split(/\n/).map(s=>s.trim()).filter(Boolean); }
function billRows(t, bill){
  if(t.mode==='full') return '';
  const row = (label, val, cls='') => `<tr${cls?' class="'+cls+'"':''}><td colspan="5" class="tl">${label}</td><td class="n">${val}</td></tr>`;
  if(!bill) return row(`Down Payment ${t.dpPct}%`, `Rp ${fmt(t.dp)}`);
  if(t.mode==='dp') return row(`Ditagihkan: Down Payment ${t.dpPct}%`, `Rp ${fmt(t.dp)}`, 'g');
  return row(`Dikurangi Down Payment ${t.dpPct}%`, `- Rp ${fmt(t.dp)}`) + row(`Ditagihkan: Pelunasan ${Math.round((100-t.dpPct)*100)/100}%`, `Rp ${fmt(t.due)}`, 'g');
}
function priceTable(bill, modeOverride){
  const t = totals(modeOverride);
  const rows = T.items.map((it,i)=>`<tr><td class="c">${i+1}</td><td><b>${esc(it.desc)}</b>${it.sn?'<div class="dsn">SN: '+esc(it.sn)+'</div>':''}</td><td class="c">${esc(it.qty)} ${esc(it.unit)}</td><td class="n">${fmt(it.price)}</td><td class="c">${esc(Number(it.disc)||0)}</td><td class="n">Rp${fmt(lineAmt(it))}</td></tr>`).join('');
  const totalRow = (label, val, cls='') => `<tr${cls?' class="'+cls+'"':''}><td colspan="5" class="tl">${label}</td><td class="n">${val}</td></tr>`;
  const sums = totalRow('Subtotal', `Rp ${fmt(t.sub)}`)
    + totalRow(`PPN ${esc(Number(T.ppn)||0)}%`, `Rp ${fmt(t.ppn)}`)
    + totalRow('Grand Total', `Rp ${fmt(t.grand)}`, 'g')
    + billRows(t, bill);
  return `<table class="dt totGrid"><colgroup><col style="width:10mm"><col><col style="width:22mm"><col style="width:28mm"><col style="width:14mm"><col style="width:34mm"></colgroup><thead><tr><th class="c">No</th><th>Description</th><th class="c">Qty</th><th class="n">Unit Price</th><th class="c">Disc %</th><th class="n">Amount</th></tr></thead><tbody>${rows}${sums}</tbody></table>`;
}
function qtyTable(){
  const rows = T.items.map((it,i)=>`<tr><td class="c">${i+1}</td><td>${esc(it.desc)}</td><td class="c">${esc(it.qty)}</td><td class="c">${esc(it.unit)}</td><td>${it.sn?'SN: '+esc(it.sn):''}</td></tr>`).join('');
  return `<table class="dt"><colgroup><col style="width:10mm"><col><col style="width:18mm"><col style="width:20mm"><col style="width:40mm"></colgroup><thead><tr><th class="c">No</th><th>Nama Barang</th><th class="c">Qty</th><th class="c">Satuan</th><th>Keterangan</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function signOne(){
  return `<div class="sign"><div></div><div>${esc(S.city)}, ${fdate(T.docDate)}<br>${esc(S.name)}<div class="sp"></div><u>${esc(S.signer)}</u><br>${esc(S.signerTitle)}</div></div>`;
}
function headLetter(){
  const contact = ['e-mail: '+esc(S.email), S.phone ? 'Nomor Handphone: '+esc(S.phone) : ''].filter(Boolean).join(' &nbsp;');
  return `<div class="lk"><img src="${logo()}"><div class="c"><b>${esc(S.name)}</b>${S.tagline?'<i>'+esc(S.tagline)+'</i>':''}<span>${esc(S.addr1)}${S.addr2?', '+esc(S.addr2):''}</span><span>${contact}</span>${S.phone2?'<span>Telp: '+esc(S.phone2)+'</span>':''}</div><div style="width:24mm"></div></div><div class="lbar" style="border-color:${esc(S.color||'#2f6db5')}"></div>`;
}
function signLetter(dateIso, lead){
  return `<div class="sign"><div></div><div>${dateIso?esc(S.city)+', '+fdate(dateIso)+'<br>':''}${lead?lead+'<br>':''}${esc(S.name)}<div class="sp"></div>${esc(S.signer)}<br>${esc(S.signerTitle)}</div></div>`;
}
function kwDoc(title, no, invNo, amount, forTxt){
  return `<div class="page">${head(title,[['Number',no],['Date',fdate(T.docDate)],['Invoice',invNo],['PO Number',T.poNo]])}
    <div class="kw"><table><colgroup><col style="width:42mm"><col style="width:6mm"><col></colgroup>
      <tr><td class="l">Sudah terima dari</td><td>:</td><td class="fill"><b>${esc(T.clientName)}</b></td></tr>
      <tr><td class="l">Uang sejumlah</td><td>:</td><td class="fill"><i>${terbilang(amount)}</i></td></tr>
      <tr><td class="l">Untuk pembayaran</td><td>:</td><td class="fill">${esc(forTxt)}</td></tr>
    </table>
    <div class="sign" style="align-items:flex-end;margin-top:8mm"><div style="text-align:left"><span class="amt">Rp ${fmt(amount)}</span></div>
    <div>${esc(S.city)}, ${fdate(T.docDate)}<br>${esc(S.name)}<div class="sp">${T.materai!==false?'<span class="mat">METERAI<br>10.000</span>':''}</div><u>${esc(S.signer)}</u><br>${esc(S.signerTitle)}</div></div></div></div>`;
}
const R = {
  SPH(){
    return `<div class="page">${head('SURAT PENAWARAN HARGA',[['Number',T.nums.SPH],['Date',fdate(T.docDate)],['Delivery',T.delivery],['Subject',T.subject]])}${toBox()}
    <p>Kami dari ${esc(S.name)} bermaksud menawarkan produk kepada ${esc(T.salut)} ${esc(T.picName||'')}. Berikut terlampir daftar harga yang kami tawarkan:</p>
    ${priceTable()}
    <p>Demikian Surat Penawaran Harga ini kami sampaikan dengan harapan bahwa ${esc(T.salut)} berminat pada produk yang kami tawarkan. Atas perhatiannya, kami ucapkan terima kasih.</p>
    <div class="notes">${T.payTerm?'&gt; '+esc(T.payTerm)+'<br>':''}${noteLines().map(s=>'&gt; '+esc(s)+'<br>').join('')}&gt; Account number: ${esc(S.bank)}</div>${signOne()}</div>`;
  },
  INV(){
    const t = totals();
    return `<div class="page">${head('INVOICE',[['Number',T.nums.INV],['Date',fdate(T.docDate)],['PO Number',T.poNo],['Due Date',fdate(T.dueDate)]])}${toBox()}
    <p>Dengan hormat, berikut kami sampaikan tagihan atas Purchase Order No. <b>${esc(T.poNo)}</b>${T.poDate?' tanggal '+fdate(T.poDate):''}:</p>
    ${priceTable(true)}
    <div class="tb">Terbilang: ${terbilang(t.due)}</div>
    <div class="notes">Pembayaran mohon ditransfer ke:<br><b>${esc(S.bank)}</b>${T.payTerm?'<br>'+esc(T.payTerm):''}</div>${noteLines().length?'<div class="notes"><b>Catatan:</b><br>'+noteLines().map(esc).join('<br>')+'</div>':''}${signOne()}</div>`;
  },
  INVDP(){
    const t = totals('dp');
    return `<div class="page">${head('INVOICE DOWN PAYMENT',[['Number',T.nums.INVDP],['Date',fdate(T.docDate)],['PO Number',T.poNo],['Due Date',fdate(T.dueDate)]])}${toBox()}
    <p>Dengan hormat, berikut kami sampaikan tagihan <b>Down Payment ${esc(t.dpPct)}%</b> atas Purchase Order No. <b>${esc(T.poNo)}</b>${T.poDate?' tanggal '+fdate(T.poDate):''}:</p>
    ${priceTable(true, 'dp')}
    <div class="tb">Terbilang: ${terbilang(t.due)}</div>
    <div class="notes">Pembayaran <b>Down Payment</b> mohon ditransfer ke:<br><b>${esc(S.bank)}</b>${T.payTerm?'<br>'+esc(T.payTerm):''}<br>Sisa tagihan setelah <b>Down Payment</b>: <b>Rp ${fmt(t.rest)}</b></div>${noteLines().length?'<div class="notes"><b>Catatan:</b><br>'+noteLines().map(esc).join('<br>')+'</div>':''}${signOne()}</div>`;
  },
  INVLU(){
    const t = totals('lunas');
    return `<div class="page">${head('INVOICE PELUNASAN',[['Number',T.nums.INVLU],['Date',fdate(T.docDate)],['PO Number',T.poNo],['Due Date',fdate(T.dueDate)]])}${toBox()}
    <p>Dengan hormat, berikut kami sampaikan tagihan <b>pelunasan ${Math.round((100-t.dpPct)*100)/100}%</b> atas Purchase Order No. <b>${esc(T.poNo)}</b>${T.poDate?' tanggal '+fdate(T.poDate):''}, setelah dikurangi <b>Down Payment</b> ${esc(t.dpPct)}%:</p>
    ${priceTable(true, 'lunas')}
    <div class="tb">Terbilang: ${terbilang(t.due)}</div>
    <div class="notes">Pembayaran pelunasan mohon ditransfer ke:<br><b>${esc(S.bank)}</b>${T.payTerm?'<br>'+esc(T.payTerm):''}</div>${noteLines().length?'<div class="notes"><b>Catatan:</b><br>'+noteLines().map(esc).join('<br>')+'</div>':''}${signOne()}</div>`;
  },
  KWT(){ return kwDoc('KWITANSI', T.nums.KWT, T.nums.INV, totals().due, T.kwFor || (totals().mode==='dp'?'Pembayaran Down Payment '+totals().dpPct+'% ':totals().mode==='lunas'?'Pelunasan ':'Pembayaran ')+'Invoice No. '+(T.nums.INV||'')+(T.poNo?' atas PO No. '+T.poNo:'')); },
  KWTDP(){
    const t = totals('dp');
    return kwDoc('KWITANSI DOWN PAYMENT', T.nums.KWTDP, T.nums.INVDP, t.due, T.kwFor || 'Pembayaran Down Payment '+t.dpPct+'% atas Invoice Down Payment No. '+(T.nums.INVDP||T.nums.INV||'')+(T.poNo?' / PO No. '+T.poNo:''));
  },
  KWTLU(){
    const t = totals('lunas');
    return kwDoc('KWITANSI PELUNASAN', T.nums.KWTLU, T.nums.INVLU, t.due, T.kwFor || 'Pelunasan '+Math.round((100-t.dpPct)*100)/100+'% setelah Down Payment '+t.dpPct+'% atas Invoice Pelunasan No. '+(T.nums.INVLU||T.nums.INV||'')+(T.poNo?' / PO No. '+T.poNo:''));
  },
  SJ(){
    return `<div class="page">${head('SURAT JALAN',[['Number',T.nums.SJ],['Date',fdate(T.shipDate||T.docDate)],['PO Number',T.poNo],['Kendaraan',T.vehicle]])}${toBox()}
    <p>Bersama ini kami kirimkan barang-barang sebagai berikut:</p>${qtyTable()}
    <p class="notes">Barang telah diterima dalam keadaan baik dan lengkap.</p>
    <div class="sign"><div>Penerima,<div class="sp"></div>( ${esc(T.picName)||'....................'} )<br>${esc(T.clientName)}</div>
    <div>Pengirim,<div class="sp"></div>( ${esc(T.driver)||'....................'} )</div>
    <div>Hormat kami,<br>${esc(S.name)}<div class="sp" style="height:17.5mm"></div><u>${esc(S.signer)}</u><br>${esc(S.signerTitle)}</div></div></div>`;
  },
  BAST(){
    return `<div class="page">${head('BERITA ACARA SERAH TERIMA',[['Number',T.nums.BAST],['Date',fdate(T.bastDate||T.docDate)],['PO Number',T.poNo]])}
    <div class="dtitle">BERITA ACARA SERAH TERIMA BARANG</div><div class="dno">Nomor: ${esc(T.nums.BAST)}</div>
    <p>Pada hari ini, ${hari(T.docDate)} tanggal ${fdate(T.docDate)}, kami yang bertanda tangan di bawah ini:</p>
    <table class="party"><colgroup><col style="width:8mm"><col style="width:32mm"><col></colgroup><tr><td>1.</td><td style="width:32mm">Nama</td><td>: ${esc(S.signer)}</td></tr><tr><td></td><td>Jabatan</td><td>: ${esc(S.signerTitle)}</td></tr>
    <tr><td></td><td>Perusahaan</td><td>: ${esc(S.name)}</td></tr><tr><td></td><td>Alamat</td><td>: ${esc(S.addr1)}, ${esc(S.addr2)}</td></tr></table>
    <p>Selanjutnya disebut <b>PIHAK PERTAMA</b>.</p>
    <table class="party"><colgroup><col style="width:8mm"><col style="width:32mm"><col></colgroup><tr><td>2.</td><td style="width:32mm">Nama</td><td>: ${esc(T.picName)}</td></tr><tr><td></td><td>Jabatan</td><td>: ${esc(T.picTitle)}</td></tr>
    <tr><td></td><td>Perusahaan</td><td>: ${esc(T.clientName)}</td></tr><tr><td></td><td>Alamat</td><td>: ${esc(T.clientAddr).replace(/\n/g,', ')}</td></tr></table>
    <p>Selanjutnya disebut <b>PIHAK KEDUA</b>.</p>
    <p>PIHAK PERTAMA telah menyerahkan kepada PIHAK KEDUA, dan PIHAK KEDUA telah menerima dari PIHAK PERTAMA, barang sesuai Purchase Order No. <b>${esc(T.poNo)}</b>${T.poDate?' tanggal '+fdate(T.poDate):''} dengan rincian sebagai berikut:</p>
    ${qtyTable()}
    <p>Barang tersebut telah diterima dalam keadaan baik, lengkap, dan sesuai dengan pesanan. Demikian Berita Acara Serah Terima ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>
    <div class="sign"><div>PIHAK KEDUA<br>${esc(T.clientName)}<div class="sp"></div><u>${esc(T.picName)||'....................'}</u><br>${esc(T.picTitle)}</div>
    <div>PIHAK PERTAMA<br>${esc(S.name)}<div class="sp"></div><u>${esc(S.signer)}</u><br>${esc(S.signerTitle)}</div></div></div>`;
  },
  GAR(){
    const days = Math.max(1, parseInt(T.garDays,10) || 360);
    const addr = esc(S.addr1)+(S.addr2?', '+esc(S.addr2):'');
    return `<div class="page serif">${headLetter()}
    <div class="ltitle">SURAT PERNYATAAN GARANSI PEKERJAAN<br>No. ${esc(T.nums.GAR)}</div>
    <p>Yang bertanda tangan di bawah ini :</p>
    <table class="kv" style="margin-left:6mm"><tr><td>1.</td><td style="width:30mm">Nama</td><td>: <b>${esc(String(S.signer).toUpperCase())}</b></td></tr>
    <tr><td>2.</td><td>Perusahaan</td><td>: <b>${esc(String(S.name).toUpperCase())}</b></td></tr>
    <tr><td>3.</td><td>Jabatan</td><td>: ${esc(S.signerTitle)}</td></tr>
    <tr><td>4.</td><td>Alamat</td><td>: ${addr}</td></tr></table>
    <p style="margin-top:5mm">Dengan ini menyatakan, sanggup dan bersedia untuk :</p>
    <p class="just" style="margin-top:4mm">MEMBERIKAN GARANSI PEKERJAAN SELAMA ${days} ( ${terbilang(days).replace(/ rupiah$/,'').toUpperCase()} ) HARI KALENDER SEJAK BERITA ACARA SERAH TERIMA PEKERJAAN SAMPAI BERAKHIRNYA MASA PEMELIHARAAN PADA :</p>
    <table class="kv" style="margin-top:4mm"><tr><td style="width:30mm">Pekerjaan</td><td>: ${esc(workName())}</td></tr>
    <tr><td>Lokasi</td><td>: ${esc(locName())}</td></tr>${T.poNo?`<tr><td>No. PO</td><td>: ${esc(T.poNo)}</td></tr>`:''}</table>
    <p class="just" style="margin-top:5mm">Demikian Surat Pernyataan ini kami buat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.</p>
    ${signLetter(T.docDate, 'Yang Membuat Pernyataan')}</div>`;
  },
  TAG(){
    const t = totals();
    const att = String(T.tagAtt||'').split('\n').map(s=>s.trim()).filter(Boolean);
    const per = tagPerihalTxt().split('\n');
    const amt = 'Rp '+fmt(t.due)+',00';
    return `<div class="page">${headLetter()}
    <div style="text-align:right;margin-bottom:6mm">${esc(S.city)}, ${fdate(T.tagDate||T.docDate)}</div>
    <table class="kv"><tr><td style="width:24mm">Nomor</td><td>: ${esc(T.nums.TAG)}</td></tr><tr><td>Lampiran</td><td>: ${esc(T.tagLamp)}</td></tr></table>
    <p style="margin-top:5mm">Kepada Yth,</p>
    <p>${esc(tagToTxt()).replace(/\n/g,'<br>')}</p>
    <table class="kv"><tr><td style="width:24mm">Perihal</td><td>: ${per.map(esc).join('<br>&nbsp;&nbsp;')}</td></tr></table>
    <p style="margin-top:5mm">Dengan Hormat,</p>
    <p class="just">Sehubungan dengan sudah selesainya pelaksanaan ${esc(workName())}${locName()?' di '+esc(locName()):''}${T.poNo?' sesuai Purchase Order No. '+esc(T.poNo):''}, bersama ini kami mengajukan permohonan pembayaran sebesar ${amt} ,- (${terbilangTitle(t.due)}).${att.length?' Sebagai bahan kelengkapan pembayaran tersebut, kami lampirkan :':''}</p>
    ${att.length?'<ol>'+att.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ol>':''}
    <p>Demikian surat ini disampaikan, atas perhatiannya diucapkan terima kasih.</p>
    ${signLetter('', '')}</div>`;
  }
};

// ---------- preview & print ----------
function renderTabs(){
  document.getElementById('tabs').innerHTML = DOCS.map(d=>`<button class="${d.k===cur?'on':''}" onclick="cur='${d.k}';render()">${d.label}</button>`).join('')
   + `<span class="sp"></span><button class="pri" id="btnOne" onclick="makePdf([cur])">Unduh PDF</button><button id="btnAll" onclick="makePdf(DOCS.map(d=>d.k))">Unduh semua (${DOCS.length})</button><span class="msg" id="pdfMsg" style="width:100%;margin:0"></span>`;
}
function render(){
  refreshPlaceholders();
  const t = totals();
  document.getElementById('sumSub').value = 'Rp '+fmt(t.sub);
  document.getElementById('sumGrand').value = 'Rp '+fmt(t.grand);
  document.getElementById('sumDue').value = 'Rp '+fmt(t.due);
  const fi = document.getElementById('f_bastDue');
  if(fi){ const base=T.bastDate||T.shipDate||T.docDate||''; fi.value = base ? bastDue(base, T.topDays!==''&&T.topDays!=null?T.topDays:topDaysFrom(T.payTerm)) : ''; }
  renderTabs();
  const pv = document.getElementById('preview');
  pv.innerHTML = R[cur]();
  const page = pv.querySelector('.page');
  const cs = getComputedStyle(pv), pad = (parseFloat(cs.paddingLeft)||0) + (parseFloat(cs.paddingRight)||0);
  const avail = pv.clientWidth - pad, w = page.offsetWidth;
  if(avail > 40 && w > 0) page.style.zoom = Math.min(1, avail / w);   // abaikan saat tab Dokumen tersembunyi
}
let _rz; window.addEventListener('resize', () => { clearTimeout(_rz); _rz = setTimeout(() => { if(!document.getElementById('docs').classList.contains('hide')) render(); }, 120); });
let pdfBusy=false;
function fileBase(keys){ const n = keys.length===1 ? DOCS.find(d=>d.k===keys[0]).label : 'Dokumen'; return (n+' '+(T.clientCode||'')+' '+(T.poNo||'')).replace(/[\/\\:*?"<>|]+/g,'-').replace(/\s+/g,' ').trim(); }
async function makePdf(keys){
  if(pdfBusy) return;
  const m = document.getElementById('pdfMsg');
  if(!window.jspdf || !window.html2canvas){ m.textContent='Pembuat PDF gagal dimuat. Muat ulang halaman lalu coba lagi.'; return; }
  pdfBusy = true; ['btnOne','btnAll'].forEach(id=>document.getElementById(id).disabled=true);
  m.className='msg'; m.textContent='Menyiapkan PDF…';
  try{
    const area = document.getElementById('printArea');
    area.innerHTML = keys.map(k=>R[k]()).join('');
    await Promise.all([...area.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r=>{im.onload=im.onerror=r;})));
    const pdf = new window.jspdf.jsPDF({unit:'mm', format:'a4', compress:true});
    let first = true;
    for(const pg of area.querySelectorAll('.page')){
      const cv = await html2canvas(pg, {scale:2, backgroundColor:'#ffffff', logging:false});
      const sliceH = Math.round(cv.width*297/210);
      for(let y=0; y<cv.height-4; y+=sliceH){
        const h = Math.min(sliceH, cv.height-y);
        const c2 = document.createElement('canvas'); c2.width=cv.width; c2.height=h;
        const ctx = c2.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,c2.width,h); ctx.drawImage(cv,0,y,cv.width,h,0,0,cv.width,h);
        if(!first) pdf.addPage(); first=false;
        pdf.addImage(c2.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,h*210/cv.width);
      }
    }
    area.innerHTML='';
    const blob = pdf.output('blob');
    const fname = fileBase(keys)+'.pdf';
    let serverMsg = '';
    if(window.PrabuCloud && T.id){
      try{
        const pf = new File([blob], fname, {type:'application/pdf'});
        const up = await PrabuCloud.upload(pf, 'pdf', {
          transactionId: T.id,
          docType: keys.length===1 ? keys[0] : 'ALL',
          docNo: keys.length===1 ? (T.nums[keys[0]]||'') : '',
          clientName: T.clientName||'',
          poNo: T.poNo||''
        });
        serverMsg = ' · tersimpan: '+up.path;
      }catch(e){ serverMsg = ' · GAGAL simpan server: '+((e&&e.message)||e); }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 60000);
    m.className = serverMsg.indexOf('GAGAL')>=0 ? 'msg warn' : 'msg';
    m.textContent='PDF diunduh: '+fname+serverMsg;
  }catch(e){
    m.className='msg warn';
    m.textContent = 'Gagal membuat PDF: '+((e&&e.message)||e);
  }finally{ pdfBusy=false; ['btnOne','btnAll'].forEach(id=>{const b=document.getElementById(id); if(b) b.disabled=false;}); }
}

// ---------- transactions ----------
function newTx(){ T = blankTx(); regenNumbers(); document.getElementById('chatText').value=''; document.getElementById('chatMsg').className='msg'; document.getElementById('chatMsg').textContent='Tempel teks pesanan dari WhatsApp/chat, lalu klik Baca data.'; document.getElementById('rawText').textContent='(belum ada)'; document.getElementById('poCanvas').style.display='none'; }
async function saveTx(){
  const hist = load('history', []);
  const isNew = !T.id;
  if(isNew){ T.id = Date.now(); DOCS.forEach(d => { C[d.k] = (Number(C[d.k])||0) + 1; }); store('counters', C); }
  const i = hist.findIndex(h=>h.id===T.id);
  const copy = JSON.parse(JSON.stringify(T));
  if(i>=0) hist[i]=copy; else hist.unshift(copy);
  const ok = store('history', hist);
  document.getElementById('saveMsg').textContent = ok ? 'Menyimpan ke MySQL…' : 'Gagal menyimpan.';
  if(!ok) return;
  return dbPutTx(copy).catch(() => null);
}
function renderHist(){
  const hist = load('history', []);
  document.getElementById('histList').innerHTML = hist.length ? hist.map(h=>`<div><span><b>${esc(h.clientName||'-')}</b> · PO ${esc(h.poNo||'-')} · ${fdate(h.docDate)}</span><span><button class="sm" onclick="openTx(${h.id})">Buka</button> <button class="sm" onclick="delTx(${h.id})">Hapus</button></span></div>`).join('') : '<p class="msg">Belum ada transaksi tersimpan.</p>';
}
function openTx(id){ const h = load('history', []).find(x=>x.id===id); if(h){ T = h; document.getElementById('chatText').value = h.chatText||''; fillForm(); render(); closeModal('histModal'); } }
function openTxDoc(id, kind){
  const h = load('history', []).find(x=>x.id===id);
  if(!h){ if(window.toast) toast('Transaksi tidak ditemukan.'); return; }
  T = JSON.parse(JSON.stringify(h));
  document.getElementById('chatText').value = T.chatText||'';
  fillForm();
  document.querySelector('[data-t=docs]').click();
  cur = DOCS.some(d=>d.k===kind) ? kind : 'INV';
  render();
}
window.openTxDoc = openTxDoc;
function delTx(id){ store('history', load('history', []).filter(x=>x.id!==id)); dbDelTx(id); renderHist(); }

// ---------- settings ----------
function openModal(id){ document.getElementById(id).classList.add('on'); }
function closeModal(id){ document.getElementById(id).classList.remove('on'); }
let pendingLogo = null;
function openSettings(){
  document.querySelectorAll('[data-s]').forEach(el => el.value = S[el.dataset.s] ?? '');
  document.querySelectorAll('[data-c]').forEach(el => el.value = C[el.dataset.c]);
  pendingLogo = null; openModal('setModal');
}
document.getElementById('logoFile').addEventListener('change', e => {
  const f = e.target.files[0]; if(!f) return;
  const im = new Image(); im.onload = () => { const k = Math.min(1, 400/Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width*k); c.height = Math.round(im.height*k); c.getContext('2d').drawImage(im,0,0,c.width,c.height); pendingLogo = c.toDataURL('image/png'); URL.revokeObjectURL(im.src); }; im.src = URL.createObjectURL(f);
});
async function saveSettings(){
  document.querySelectorAll('[data-s]').forEach(el => S[el.dataset.s] = el.value);
  document.querySelectorAll('[data-c]').forEach(el => C[el.dataset.c] = Number(el.value)||1);
  if(pendingLogo && window.PrabuCloud){
    try{
      const blob = await (await fetch(pendingLogo)).blob();
      const f = new File([blob], 'logo.png', {type:'image/png'});
      const up = await PrabuCloud.upload(f, 'logo', {});
      S.logo = up.url; S.logoFileId = up.id;
    }catch(e){ setSync('Logo gagal diunggah: '+((e&&e.message)||e), false); }
  }else if(pendingLogo) S.logo = pendingLogo;
  store('settings', S); store('counters', C);
  pendingLogo = null;
  document.getElementById('hdrLogo').src = logo();
  if(!T.id && T.numsAuto) DOCS.forEach(d=>T.nums[d.k]=makeNum(d.k));
  closeModal('setModal'); fillForm(); render();
}
function exportData(){
  const lsj = (k, d) => { try{ const v = JSON.parse(localStorage.getItem(k)); return v===null?d:v; }catch(e){ return d; } };
  const data = {settings:S, counters:C, history:load('history',[]), po_d:lsj('po_d',[]), po_s:lsj('po_s',{}), po_t:lsj('po_t',{}), theme:localStorage.getItem('prabu.theme')};
  const name = 'backup-dokumen-prabu-'+today()+'.json', body = JSON.stringify(data,null,1);
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([body],{type:'application/json'})); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 60000);
}
document.getElementById('impFile').addEventListener('change', e => {
  const f = e.target.files[0]; if(!f) return;
  f.text().then(txt => {
    const d = JSON.parse(txt);
    if(!d || typeof d!=='object' || (!d.settings && !d.counters && !d.history)) throw new Error('format tidak dikenali');
    if(d.settings){ S = Object.assign({}, DEFAULT_SET, d.settings); store('settings',S); }
    if(d.counters){ C = Object.assign({SPH:17, INV:1, INVDP:1, INVLU:1, KWT:1, KWTDP:1, KWTLU:1, SJ:1, BAST:1, GAR:11, TAG:22}, d.counters); store('counters',C); }
    if(Array.isArray(d.history)){ store('history',d.history); d.history.forEach(x => dbPutTx(x, false)); }
    openSettings(); document.getElementById('hdrLogo').src=logo(); fillForm(); render();
    if(window.PrabuCloud){
      const lsj = (k, dv) => { try{ const v = JSON.parse(localStorage.getItem(k)); return v===null?dv:v; }catch(e){ return dv; } };
      PrabuCloud.api('migrate.import', {payload:{
        settings:S, counters:C, history:load('history',[]),
        po_d:lsj('po_d',[]), po_s:lsj('po_s',{}), po_t:lsj('po_t',{}),
        theme:localStorage.getItem('prabu.theme')
      }}).then(() => hydrate()).catch(err => setSync('Gagal migrasi MySQL: '+((err&&err.message)||err), false));
    }
    toast('Backup berhasil dipulihkan');
  }).catch(err => { toast('File backup tidak valid: '+((err&&err.message)||err)); })
   .finally(() => { e.target.value=''; });
});

// ---------- label nomor PO (semua variasi klien) ----------
// Dikenali otomatis: Purchase Order, Purchase Order Number/No., PO Number, PO No.,
// No. PO / Nomor PO / No. Purchase Order, PO#, P.O., atau PO saja.
const PO_LABEL_SRC = '(?:no\\.?\\s*(?:purchase\\s*order|p\\.?\\s?o\\.?)|nomor\\s*(?:purchase\\s*order|p\\.?\\s?o\\.?)|purchase\\s*order(?:\\s*(?:no\\.?|number|num|nomor|#))?|p\\.?\\s?o\\.?(?:\\s*(?:no\\.?|number|num|nomor|#))?)';
const PO_STOP_SRC = 'date|tanggal|tgl|number|nomor|no|order|purchase|item|description|deskripsi|qty|quantity|total|amount|harga|price|status|client|customer|supplier|vendor|kepada|to|attn|up|pic|term|terms|payment|pembayaran|ppn|note|notes|catatan';
const PO_NOT_VALUE_RE = new RegExp('^(?:'+PO_STOP_SRC+')$','i');
function cleanPoValue(v){
  v = String(v||'').replace(/\u00a0/g,' ').trim()
    .replace(/^[\s:#=\-–.]+/,'').replace(/[\s,;:.#\-–]+$/,'').replace(/\s+/g,' ');
  v = v.split(new RegExp('\\s+(?:'+PO_STOP_SRC+')\\b','i'))[0].trim();
  if(!v || PO_NOT_VALUE_RE.test(v)) return '';
  v = v.replace(new RegExp('^'+PO_LABEL_SRC+'(?:\\s*[:#=]\\s*|\\s+)','i'),'').trim()
       .replace(/^[\s:#=\-–.]+/,'').replace(/[\s,;:.#\-–]+$/,'');
  return (v && !PO_NOT_VALUE_RE.test(v)) ? v : '';
}
function findPoNo(text){
  const lines = String(text||'').split(/\r?\n/);
  const re = new RegExp('(?:^|[^A-Za-z0-9])('+PO_LABEL_SRC+')(?![A-Za-z])\\s*[:#=]?\\s*([A-Z0-9][A-Z0-9\\/\\-. ]{0,40})','i');
  const directRe = new RegExp('^('+PO_LABEL_SRC+')(?![A-Za-z])([\\/\\-.#]?[A-Z0-9][A-Z0-9\\/\\-.]{1,40})$','i');
  const labelOnlyRe = new RegExp('(?:^|[^A-Za-z0-9])'+PO_LABEL_SRC+'(?![A-Za-z])\\s*[:#=]?\\s*$','i');
  for(let i=0;i<lines.length;i++){
    const ln = lines[i].replace(/\u00a0/g,' ').trim();
    if(!ln) continue;
    const m = ln.match(re);
    let v = m ? cleanPoValue(m[2]) : '';
    if(!v && (labelOnlyRe.test(ln) || (m && !cleanPoValue(ln.slice(ln.toLowerCase().indexOf(m[1].toLowerCase()) + m[1].length))))){
      for(let j=i+1; j<Math.min(lines.length, i+4); j++){
        const nx = lines[j].replace(/\u00a0/g,' ').trim();
        if(!nx) continue;
        const nm = nx.match(/^([A-Z0-9][A-Z0-9\/\-. ]{0,40})/);
        v = cleanPoValue(nm ? nm[1] : nx.split(/\s{2,}/)[0]);
        break;
      }
    }
    if(v && /\d/.test(v)) return v;
    const d = ln.match(directRe);
    if(d && /\d/.test(d[2])) return cleanPoValue(ln) || d[2];
  }
  return '';
}

// ---------- chat text reading ----------
const CHAT_KEYS = [
  ['clientName', /^(kepada|kpd|yth|pembeli|customer|klien|perusahaan)$/],
  ['clientAddr', /^(alamat|address)$/],
  ['pic', /^(up|u p|u\/p|attn|attention|pic|kontak)$/],
  ['clientPhone', /^(telp|tlp|tel|telepon|hp|no hp|phone|wa|no telp)$/],
  ['poNo', new RegExp('^'+PO_LABEL_SRC+'$','i')],
  ['poDate', /^(tanggal po|tgl po|tanggal|tgl)$/],
  ['shipDate', /^(tanggal kirim|tgl kirim|kirim|tanggal pengiriman|tgl pengiriman|pengiriman)$/],
  ['subject', /^(perihal|hal|subject)$/],
  ['ppn', /^(ppn|pajak)$/],
  ['dp', /^(dp|uang muka)$/],
  ['sn', /^(sn|s\/n|serial|serial number|no seri|nomor seri)$/],
  ['notes', /^(catatan|note|notes|keterangan|ket)$/],
];
const CHAT_ITEM_RE = /^(.+?)\s+(\d+(?:[.,]\d+)?)\s*([A-Za-z]{1,10})?\.?\s*[x×*@]\s*(?:Rp\.?\s*)?(\d[\d.,]*)\s*(rb|ribu|k|jt|juta)?(?:\s*[=:]\s*(?:Rp\.?\s*)?(\d[\d.,]*)\s*(rb|ribu|k|jt|juta)?)?(.*)$/i;
function chatNum(s, suf){
  const n = parseNum(String(s).replace(/[.,\-]+$/,'')); if(n===null) return null;
  const k = suf ? ({rb:1e3,ribu:1e3,k:1e3,jt:1e6,juta:1e6})[suf.toLowerCase()] : 1;
  return n*k;
}
function parseChat(text){
  const out = {items:[], notes:[], addr:[], warn:[], skipped:[], totals:[]};
  let last = null;
  String(text||'').split(/\r?\n/).forEach((raw, li) => {
    const ln = raw.replace(/\*\*|__/g,'').trim();
    if(!ln){ last = null; return; }
    const body = ln.replace(/^(?:[-•*]|\d{1,3}[.)])\s+/, '');
    if(/tanpa\s*ppn|non[\s-]*ppn|exclude\s*ppn|ppn\s*0\s*%/i.test(ln)) out.ppn = 0;
    // "PPN 11%" / "DP 30%" with or without colon
    let m = body.match(/^(ppn|pajak|dp|uang muka)\s*:?\s*(\d+(?:[.,]\d+)?)\s*%/i);
    if(m){ const v = parseFloat(m[2].replace(',','.')); if(/^(ppn|pajak)/i.test(m[1])) out.ppn = v; else out.dp = v; last = null; return; }
    m = body.match(/^([A-Za-z0-9.\/# ]{1,32}?)\s*:\s*(.*)$/);
    if(m){
      const key = m[1].toLowerCase().replace(/\./g,' ').replace(/\s+/g,' ').trim();
      const hit = CHAT_KEYS.find(k => k[1].test(key));
      if(hit){
        const v = m[2].trim(), f = hit[0];
        if(f==='sn'){ const it = out.items[out.items.length-1]; if(it) it.sn = it.sn ? it.sn+', '+v : v; else out.warn.push('Baris '+(li+1)+': SN tanpa barang di atasnya.'); last = null; }
        else if(f==='notes'){ if(v) out.notes.push(v); last = 'notes'; }
        else if(f==='clientAddr'){ if(v) out.addr.push(v); last = 'addr'; }
        else if(f==='poDate' || f==='shipDate'){ const d = findDate(v); if(d) out[f] = d; else out.warn.push('Baris '+(li+1)+': tanggal "'+v+'" tidak dikenali.'); last = null; }
        else if(f==='ppn' || f==='dp'){ const n = parseFloat(v.replace(',','.')); if(!isNaN(n)) out[f] = n; last = null; }
        else { out[f] = v; last = null; }
        return;
      }
    }
    m = body.match(CHAT_ITEM_RE);
    if(m){
      const qty = chatNum(m[2]), price = chatNum(m[4], m[5]);
      if(qty && price){
        let desc = m[1].replace(/[\s,;:\-–]+$/,'').trim();
        const unit = m[3] ? m[3].toLowerCase() : 'pcs';
        const it = {desc, qty, unit, price, disc:0, sn:''};
        const tail = (m[8]||'').trim().replace(/^[—–\-,;]\s*/,'');
        const snm = tail.match(/^(?:sn|s\/n)\s*:?\s*(.+)$/i); if(snm) it.sn = snm[1].trim();
        out.items.push(it);
        if(m[6]){ const tot = chatNum(m[6], m[7]); if(tot!==null && Math.abs(tot - qty*price) > 1) out.warn.push(`Barang ${out.items.length} (${desc}): ${fmt(qty)} × Rp${fmt(price)} = Rp${fmt(qty*price)}, bukan Rp${fmt(tot)}. Dipakai Rp${fmt(qty*price)}.`); }
        last = null; return;
      }
    }
    m = body.match(/^(sub\s*total|grand\s*total|total(?:\s*harga)?|jumlah)\b[^\d]*(\d[\d.,]*)/i);
    if(m){ out.totals.push({kind: /^sub/i.test(m[1]) ? 'sub' : /^grand/i.test(m[1]) ? 'grand' : 'any', v: chatNum(m[2]), line: li+1}); last = null; return; }
    if(last==='notes'){ out.notes.push(body); return; }
    if(last==='addr'){ out.addr.push(body); return; }
    out.skipped.push(ln);
  });
  return out;
}
function readChat(){
  const text = document.getElementById('chatText').value;
  const msg = document.getElementById('chatMsg');
  const d = parseChat(text);
  if(!d.items.length && !d.clientName){
    // free-form text (e.g. a PO copied as text): try the PO reader, then AI if available
    const p = parsePO(String(text||'').split(/\r?\n/));
    if(p.items.length || p.poNo || p.clientName){
      lastSrc = {kind:'text', text}; applyParsed(p, 'Terbaca dari teks'); T.chatText = text;
      msg.className='msg'; msg.textContent = 'Teks dibaca sebagai PO. Hasilnya ada di kotak upload di atas.';
      SAMPLE.then(s => { if(s) aiRead(); }); return;
    }
    msg.className='msg warn'; msg.innerHTML = 'Tidak ada data yang terbaca. Pastikan barang ditulis seperti <b>Nama barang 3pcs x Rp210.000</b>.';
    SAMPLE.then(s => { if(s && String(text||'').trim()){ msg.innerHTML += ' Mencoba membaca dengan AI…'; lastSrc = {kind:'text', text}; aiRead(); } });
    return;
  }
  T = blankTx(); T.chatText = text;
  if(d.clientName) T.clientName = d.clientName;
  if(d.addr.length) T.clientAddr = d.addr.join('\n');
  if(d.clientPhone) T.clientPhone = d.clientPhone;
  if(d.poNo) T.poNo = d.poNo;
  if(d.poDate) T.poDate = d.poDate;
  if(d.shipDate){ T.shipDate = d.shipDate; T.delivery = fdate(d.shipDate); }
  if(d.pic){
    let p = d.pic, title = '';
    const pm = p.match(/^(.*?)\s*\((.+)\)\s*$/) || p.match(/^(.*?)\s+[-–]\s+(.+)$/);
    if(pm){ p = pm[1]; title = pm[2]; }
    if(/^(ibu|bu|mrs|ms)\b/i.test(p)) T.salut = 'Ibu';
    T.picName = p.replace(/^(bapak|bpk|pak|bp|mr|ibu|bu|mrs|ms)\.?\s+/i,'').trim(); T.picTitle = title.trim();
  }
  if(d.items.length) T.items = d.items;
  T.notes = d.notes.join('\n');
  if(d.ppn!==undefined) T.ppn = d.ppn;
  if(d.dp){ T.dpPct = d.dp; T.billMode = 'dp'; }
  if(/pembayaran|pelunasan|\bdp\b|termin/i.test(T.notes)) T.payTerm = '';
  else if(d.dp) T.payTerm = `Down Payment ${d.dp}%. Pelunasan ${100-d.dp}%.`;
  T.clientCode = initials(T.clientName||'');
  T.subject = d.subject || (T.items[0] ? T.items[0].desc.split(/\s+-\s+|\s{2,}|\s\(/)[0] : '');
  regenNumbers();
  const t = totals();
  d.totals.forEach(x => {
    if(x.v===null) return;
    const ok = x.kind==='sub' ? Math.abs(x.v-t.sub)<=1 : x.kind==='grand' ? Math.abs(x.v-t.grand)<=1 : (Math.abs(x.v-t.sub)<=1 || Math.abs(x.v-t.grand)<=1);
    if(!ok) d.warn.push(`Baris ${x.line}: total di chat Rp${fmt(x.v)}, hitungan aplikasi subtotal Rp${fmt(t.sub)} / grand total Rp${fmt(t.grand)}.`);
  });
  const info = [];
  if(d.ppn===undefined) info.push(`PPN tidak disebut, dipakai ${T.ppn}% (ubah di bagian Barang jika perlu).`);
  if(!d.clientName) info.push('Nama klien (Kepada:) tidak ada.');
  if(!d.poNo) info.push('No PO tidak ada.');
  if(d.skipped.length) info.push('Baris yang dilewati: '+d.skipped.map(s=>'"'+esc(s.slice(0,50))+'"').join(', '));
  const warn = d.warn.map(esc);
  msg.className = warn.length ? 'msg warn' : 'msg';
  msg.innerHTML = `Terbaca: <b>${d.items.length} barang</b>, subtotal Rp${fmt(t.sub)}, grand total Rp${fmt(t.grand)}${t.mode==='dp'?`, Down Payment ${t.dpPct}% Rp${fmt(t.dp)}`:''}.`
    + [...warn.map(w=>'<br>⚠ '+w), ...info.map(s=>'<br>'+s)].join('') + '<br>Periksa isian sebelum mencetak.';
}
// ---------- PO reading ----------
// Worker dari blob URL diblokir di sebagian lingkungan (mis. dalam sandbox). Jalankan kode worker di thread utama:
// jika window.pdfjsWorker ada, pdf.js otomatis memakai mode tanpa Worker terpisah.
pdfjsLib.GlobalWorkerOptions.workerSrc = '/assets/js/vendor/pdfWorker.js';
let _pdfWorkerReady = false;
function ensurePdfWorker(){
  _pdfWorkerReady = true;
  return Promise.resolve();
}
const drop = document.getElementById('drop'), poFile = document.getElementById('poFile');
drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
drop.addEventListener('dragleave', () => drop.classList.remove('over'));
drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); if(e.dataTransfer.files[0]) readPO(e.dataTransfer.files[0]); });
poFile.addEventListener('change', e => { if(e.target.files[0]) readPO(e.target.files[0]); poFile.value=''; });

async function pdfLines(pdf){
  const lines = [];
  for(let p=1; p<=pdf.numPages; p++){
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const rows = [];
    tc.items.forEach(it => {
      if(!it.str || !it.str.trim()) return;
      const x = it.transform[4], y = it.transform[5], h = Math.abs(it.transform[3]) || 10;
      let r = rows.find(r => Math.abs(r.y - y) < Math.max(2.5, h*0.4));
      if(!r){ r = {y, parts:[]}; rows.push(r); }
      r.parts.push({x, w:it.width, s:it.str, h});
    });
    rows.sort((a,b)=>b.y-a.y);
    rows.forEach(r => {
      r.parts.sort((a,b)=>a.x-b.x);
      let s = '', end = null;
      r.parts.forEach(pt => {
        if(end!==null){ const gap = pt.x - end; s += gap > pt.h*1.2 ? '   ' : (gap > pt.h*0.15 && !s.endsWith(' ') && !pt.s.startsWith(' ') ? ' ' : ''); }
        s += pt.s; end = pt.x + pt.w;
      });
      lines.push(s.replace(/\s+$/,''));
    });
  }
  return lines;
}
function parseNum(tok){
  let t = tok.replace(/rp\.?/i,'').replace(/\s/g,'');
  const hasD = t.includes('.'), hasC = t.includes(',');
  if(hasD && hasC){ if(t.lastIndexOf(',') > t.lastIndexOf('.')) t = t.replace(/\./g,'').replace(',','.'); else t = t.replace(/,/g,''); }
  else if(hasD){ t = /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g,'') : t; }
  else if(hasC){ t = /^\d{1,3}(,\d{3})+$/.test(t) ? t.replace(/,/g,'') : t.replace(',','.'); }
  const n = parseFloat(t); return isNaN(n) ? null : n;
}
const MON = {jan:0,januari:0,january:0,feb:1,februari:1,february:1,mar:2,maret:2,march:2,apr:3,april:3,mei:4,may:4,jun:5,juni:5,june:5,jul:6,juli:6,july:6,agu:7,agt:7,ags:7,agustus:7,aug:7,august:7,sep:8,sept:8,september:8,okt:9,oktober:9,oct:9,october:9,nov:10,nopember:10,november:10,des:11,desember:11,dec:11,december:11};
function toIso(y,m,d){ y=Number(y); if(y<100) y+=2000; if(m<0||m>11||d<1||d>31) return ''; return y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'); }
function findDate(s){
  let m = s.match(/\b(\d{1,2})[\s\-\/.]+([A-Za-z]{3,9})[\s\-\/.,]+(\d{2,4})\b/);
  if(m && MON[m[2].toLowerCase()]!==undefined) return toIso(m[3], MON[m[2].toLowerCase()], Number(m[1]));
  m = s.match(/\b([A-Za-z]{3,9})\s+(\d{1,2}),?\s+(\d{4})\b/);
  if(m && MON[m[1].toLowerCase()]!==undefined) return toIso(m[3], MON[m[1].toLowerCase()], Number(m[2]));
  m = s.match(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/); if(m) return toIso(m[1], Number(m[2])-1, Number(m[3]));
  m = s.match(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/); if(m) return toIso(m[3], Number(m[2])-1, Number(m[1]));
  return '';
}
const UNIT_RE = /^(pcs|pc|unit|units|ea|each|set|sets|lot|buah|bh|btg|batang|meter|mtr|m|roll|rol|box|pack|pak|ls|kg|lembar|lbr|item|nos)\.?$/i;
function parseItems(lines){
  const items = [];
  lines.forEach((ln, li) => {
    const toks = [];
    const re = /(?:^|(?<=[\s:]))(?:Rp\.?\s*)?\d[\d.,]*(?=\s|$|%)/gi; let m;
    while((m = re.exec(ln))){ const v = parseNum(m[0]); if(v!==null) toks.push({v, i:m.index, e:m.index+m[0].length, raw:m[0]}); }
    if(toks.length < 3) return;
    let best = null;
    for(let c=toks.length-1; c>=2 && !best; c--){
      const amt = toks[c].v; if(amt < 1) continue;
      for(let a=0; a<c && !best; a++) for(let b=a+1; b<c && !best; b++){
        const q = toks[a].v, p = toks[b].v;
        if(q<=0 || q>100000 || p<=0) continue;
        const discs = [0]; for(let d=b+1; d<c; d++) if(toks[d].v<100) discs.push(toks[d].v);
        for(const d of discs){ const calc = q*p*(1-d/100); if(Math.abs(calc-amt) <= Math.max(1, amt*0.005)){ best={a,b,d,q,p}; break; } }
      }
    }
    if(!best) return;
    let desc = ln.slice(0, toks[best.a].i).replace(/^[^A-Za-z0-9(]+/, '').replace(/^[A-Za-z]{1,2}[,;:|]\s+/, '').replace(/^\s*\d{1,3}[.)]?\s+/, '').trim();
    if(best.a>0 && !desc){ desc = ln.slice(toks[best.a-1].e, toks[best.a].i).trim(); }
    if(!desc && li>0) desc = lines[li-1].trim();
    const after = ln.slice(toks[best.a].e, toks[best.b].i).trim().split(/\s+/)[0] || '';
    const unit = UNIT_RE.test(after) ? after.replace(/\.$/,'') : 'pcs';
    desc = desc.replace(/\s{2,}/g,' ').replace(new RegExp('\\s+'+unit+'$','i'),'');
    items.push({desc, qty:best.q, unit, price:best.p, disc:best.d});
  });
  return items;
}
function parsePO(lines){
  const txt = lines.join('\n'), out = {};
  const me = /prabu/i;
  let m;
  out.poNo = findPoNo(txt);
  for(const ln of lines){ if(/(date|tanggal|tgl)/i.test(ln)){ const d = findDate(ln); if(d){ out.poDate = d; break; } } }
  if(!out.poDate) out.poDate = findDate(txt);
  const coIdx = lines.findIndex(l => /\b(PT|CV|PD|UD)\b\.?\s*[A-Z]/.test(l) && !me.test(l));
  if(coIdx>=0){
    const raw = lines[coIdx].split(/\s{3,}/).find(s => /\b(PT|CV|PD|UD)\b/.test(s) && !me.test(s)) || lines[coIdx];
    out.clientName = raw.replace(/^.*?(?=\b(PT|CV|PD|UD)\b)/,'').trim();
    const adr = [];
    for(let i=coIdx+1; i<Math.min(lines.length, coIdx+4); i++){
      const l = lines[i].split(/\s{3,}/)[0].trim();
      if(!l || me.test(l) || /(purchase|order|tanggal|\bdate\b|telp|phone|fax|email|e-mail|npwp|kepada|vendor|supplier|to:|attn|attention|\bu\.?p\.?\b|\bpic\b|contact|ppn|total|qty|description|deskripsi)/i.test(l) || /^\d{1,3}[.)]\s/.test(l) || /\d{1,3}(\.\d{3}){2,}/.test(l)) break;
      adr.push(l);
    }
    out.clientAddr = adr.join('\n');
  }
  m = txt.match(/(?:Attn|Attention|U\.?p\.?|Contact|PIC|Up\s*:|Requested\s*by|Prepared\s*by|Dibuat\s*oleh|Pemohon)\s*[:.]?\s*((?:Bpk\.?|Bapak|Ibu|Mr\.?|Mrs\.?|Ms\.?)?\s*[A-Z][A-Za-z.' ]{2,40})/);
  if(m && /^(Ibu|Mrs|Ms)\b/i.test(m[1].trim())) out.salut = 'Ibu';
  if(m) out.picName = m[1].replace(/^(Bpk\.?|Bapak|Ibu|Mr\.?|Mrs\.?|Ms\.?)\s*/,'').split(/\s{3,}/)[0].trim();
  const phones = [...txt.matchAll(/(?:Telp|Tel|Phone|Hp|HP|Telepon|Mobile)\.?\s*[:.]?\s*(\+?[\d][\d\s\-()]{6,}\d)/g)].map(x=>x[1].trim()).filter(p => p.replace(/\D/g,'') !== S.phone.replace(/\D/g,''));
  if(phones[0]) out.clientPhone = phones[0];
  m = txt.match(/PPN\s*(\d{1,2}(?:[.,]\d+)?)\s*%/i); if(m) out.ppn = parseFloat(m[1].replace(',','.'));
  m = txt.match(/(?:Payment\s*Terms?|Term\s*of\s*Payment|TOP|Pembayaran)\s*[:.]?\s*([^\n]{3,60})/i); if(m) out.payTerm = m[1].split(/\s{3,}/)[0].trim();
  out.items = parseItems(lines);
  return out;
}
// ---- input sources: PDF with text, scanned PDF / photo, typed text ----
let lastSrc = null;            // {kind:'text', text} | {kind:'images', blobs, text}
let aiCtl = null;
const SAMPLE = Promise.resolve(null);
SAMPLE.then(s => { if(s){ document.getElementById('aiRow').hidden = false; document.getElementById('chatAiBtn').hidden = false; } });
function chatAI(){ const text = document.getElementById('chatText').value; if(!text.trim()){ document.getElementById('chatMsg').textContent='Tempel teks terlebih dahulu.'; return; } lastSrc = {kind:'text', text}; aiRead().then(()=>{ T.chatText = text; }); document.getElementById('chatMsg').textContent = 'AI membaca teks… hasilnya tampil di kotak upload di atas.'; }
function setMsg(txt, warn){ const m = document.getElementById('poMsg'); m.className = warn ? 'msg warn' : 'msg'; m.textContent = txt; }
function applyParsed(d, how){
  T = blankTx();
  ['poNo','poDate','clientName','clientAddr','clientPhone','picName','picTitle','payTerm','subject','work','location'].forEach(k => { if(d[k]) T[k] = String(d[k]).trim(); });
  if(d.ppn!==undefined && d.ppn!==null && d.ppn!=='' && !isNaN(Number(d.ppn))) T.ppn = Number(d.ppn);
  if(/^(ibu|mrs|ms)\b/i.test(String(d.salut||''))) T.salut = 'Ibu';
  const items = (Array.isArray(d.items) ? d.items : []).map(it => ({desc:String(it.desc||'').trim(), qty:Number(it.qty)||1, unit:String(it.unit||'pcs').trim()||'pcs', price:Number(it.price)||0, disc:Number(it.disc)||0, sn:String(it.sn||'').trim()})).filter(it => it.desc || it.price);
  if(items.length) T.items = items;
  T.clientCode = initials(T.clientName||'');
  T.subject = T.subject || (T.items[0] ? T.items[0].desc.split(/\s+-\s+|\s{2,}/)[0] : '');
  regenNumbers();
  const found = ['poNo','clientName'].filter(k=>T[k]).length;
  setMsg(`${how}: ${items.length} barang, No. PO ${T.poNo||'tidak ditemukan'}, klien ${T.clientName||'tidak ditemukan'}. Periksa semua isian sebelum mengunduh.`, !(items.length && found===2));
}
async function canvasToBlob(cv){ return new Promise(r => cv.toBlob(r, 'image/jpeg', 0.9)); }
function showPreview(src){ const cv = document.getElementById('poCanvas'); cv.width = src.width; cv.height = src.height; cv.getContext('2d').drawImage(src, 0, 0); cv.style.display = 'block'; }
async function readPO(file){
  setMsg('Membaca '+file.name+' …');
  if(window.PrabuCloud){
    var upFn = (file.size > 4 * 1024 * 1024) ? PrabuCloud.uploadDirect : PrabuCloud.upload;
    upFn(file, 'po', {transactionId:T.id||'', clientName:T.clientName||'', poNo:T.poNo||''})
      .then(function(up){ PrabuCloud.lastPoFileId = up.id; T.poFileId = up.id; })
      .catch(function(e){ setMsg('PO terbaca, tapi gagal diunggah: '+((e&&e.message)||e), true); });
  }
  try{
    let canvases = [], lines = [];
    if(/^image\//.test(file.type)){
      const img = await createImageBitmap(file);
      const k = Math.min(1, 2400/Math.max(img.width, img.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.width*k); cv.height = Math.round(img.height*k);
      const ctx = cv.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,cv.width,cv.height); ctx.drawImage(img,0,0,cv.width,cv.height);
      canvases = [cv];
    } else {
      ensurePdfWorker();
      const pdf = await pdfjsLib.getDocument({data: await file.arrayBuffer()}).promise;
      lines = await pdfLines(pdf);
      if(lines.join('').replace(/\s/g,'').length < 40){
        for(let p=1; p<=Math.min(pdf.numPages, 3); p++){
          const page = await pdf.getPage(p), vp0 = page.getViewport({scale:1});
          const vp = page.getViewport({scale: Math.min(3, 2000/Math.max(vp0.width, vp0.height))});
          const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
          const ctx = cv.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,cv.width,cv.height);
          await page.render({canvasContext: ctx, viewport: vp}).promise; canvases.push(cv);
        }
      } else {
        const page = await pdf.getPage(1), vp = page.getViewport({scale:1.4});
        const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
        await page.render({canvasContext: cv.getContext('2d'), viewport: vp}).promise; showPreview(cv);
      }
    }
    if(canvases.length){
      showPreview(canvases[0]);
      const blobs = await Promise.all(canvases.map(canvasToBlob));
      lastSrc = {kind:'images', blobs, text:''};
      const s = await SAMPLE;
      if(s){ return aiRead(); }
      if(window.Tesseract){
        const text = await ocr(canvases);
        lastSrc.text = text;
        document.getElementById('rawText').textContent = text || '(tidak ada teks)';
        if(text.replace(/\s/g,'').length < 20){ setMsg('Teks pada gambar tidak terbaca. Isi data secara manual dengan melihat gambar PO di bawah.', true); return; }
        applyParsed(parsePO(text.split('\n')), 'Terbaca dari scan (OCR)');
        return;
      }
      setMsg('PO ini berupa gambar/scan. Pembacaan scan butuh fitur AI yang tidak tersedia di sini. Isi data secara manual dengan melihat gambar PO di bawah.', true);
      return;
    }
    const text = lines.join('\n');
    lastSrc = {kind:'text', text};
    document.getElementById('rawText').textContent = text;
    applyParsed(parsePO(lines), 'Terbaca');
    if(await SAMPLE) aiRead();
  }catch(e){ setMsg('Gagal membaca file: '+((e&&e.message)||e), true); }
}
const AI_PROMPT = `Kamu membaca Purchase Order (PO) dari klien untuk perusahaan vendor "VENDOR". Ambil data PO dan jawab HANYA dengan satu objek JSON, tanpa penjelasan, dengan bentuk:
{"poNo":"","poDate":"YYYY-MM-DD","clientName":"","clientAddr":"","clientPhone":"","picName":"","picTitle":"","salut":"Bapak|Ibu","ppn":11,"payTerm":"","subject":"","work":"","location":"","items":[{"desc":"","qty":1,"unit":"pcs","price":0,"disc":0,"sn":""}]}
Aturan: clientName = perusahaan PEMBERI PO (pembeli), bukan VENDOR. picName = nama kontak/penanggung jawab di pihak klien tanpa gelar sapaan. price = harga satuan sebelum pajak dalam rupiah sebagai angka (tanpa titik ribuan). disc = persen diskon per baris (0 jika tidak ada). ppn = persen PPN di PO (0 jika tidak ada PPN, null jika tidak disebut). subject = nama singkat produk/merek utama. work = nama pekerjaan/pengadaan jika disebut. location = lokasi pengiriman/pekerjaan jika disebut. clientAddr boleh beberapa baris dipisah \\n. poNo = nomor PO berapa pun labelnya: "Purchase Order", "Purchase Order Number", "Purchase Order No.", "PO Number", "PO No.", "PO#", "No. PO", "Nomor PO", "No. Purchase Order", atau "PO" saja; abaikan label tanggal/qty/total dan jangan mengambil angka dari tanggal. Isi "" untuk data yang tidak ada. Jangan mengarang.`;
async function aiRead(){
  const s = await SAMPLE; if(!s || !lastSrc) return;
  const btn = document.getElementById('aiBtn'), stop = document.getElementById('aiStop');
  aiCtl = new AbortController(); btn.disabled = true; stop.hidden = false;
  setMsg('AI sedang membaca PO… (bisa 10–60 detik)');
  try{
    const prompt = AI_PROMPT.replace('VENDOR', S.name) + (lastSrc.kind==='images' ? '\n\nPO terlampir sebagai gambar (halaman berurutan).' : '\n\nIsi PO (teks hasil ekstraksi, kolom tabel dipisah spasi):\n"""\n'+lastSrc.text.slice(0, 60000)+'\n"""');
    const opts = {signal: aiCtl.signal};
    if(lastSrc.kind==='images') opts.images = lastSrc.blobs;
    const d = await s.json(prompt, opts);
    if(!d || typeof d !== 'object') throw {code:'invalid_json'};
    applyParsed(d, 'Dibaca oleh AI');
  }catch(e){
    const c = e && e.code;
    const txt = c==='cancelled' ? 'Pembacaan AI dibatalkan.' : c==='not_granted' ? 'Akses AI tidak diizinkan. Data diisi dari pembacaan biasa; periksa dan lengkapi secara manual.' : c==='rate_limited' ? 'AI sedang sibuk. Tunggu sebentar lalu klik "Baca ulang dengan AI".' : (c==='images_unavailable'||c==='image_rejected') ? 'Gambar tidak bisa dikirim ke AI di tampilan ini. Isi data secara manual.' : 'AI gagal membaca PO. Periksa isian atau klik "Baca ulang dengan AI".';
    setMsg(txt, true);
  }finally{ btn.disabled = false; stop.hidden = true; aiCtl = null; }
}
function aiReread(){ if(!lastSrc){ setMsg('Upload PO atau ketik teks PO terlebih dahulu.', true); return; } aiRead(); }
function aiAbort(){ if(aiCtl) aiCtl.abort(); }

// ---- offline OCR (only present in the offline build) ----
let tessWorker = null;
async function ocr(canvases){
  if(!tessWorker){
    setMsg('Menyiapkan pembaca scan (OCR)… pertama kali bisa 10–20 detik.');
    const fetchSrc = async(id) => { const r=await fetch('/assets/js/vendor/'+id+'.js'); return await r.text(); };
    const [tessCore, tessWorkerSrc, tessInd, tessEng] = await Promise.all(['tessCore','tessWorkerSrc','tessInd','tessEng'].map(fetchSrc));
    const pre = 'const __LANG={ind:"'+tessInd.trim()+'",eng:"'+tessEng.trim()+'"};const __of=self.fetch;self.fetch=function(u){const m=String(u).match(/(\\w+)\\.traineddata/);if(m&&__LANG[m[1]]){const b=atob(__LANG[m[1]]);const a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return Promise.resolve(new Response(a));}return __of.apply(self,arguments);};\n';
    const url = URL.createObjectURL(new Blob([pre, tessCore, '\n;', tessWorkerSrc], {type:'text/javascript'}));
    tessWorker = await Tesseract.createWorker('ind+eng', 1, {workerPath:url, workerBlobURL:false, corePath:'local.js', langPath:'https://local/lang', gzip:true, cacheMethod:'none',
      logger: m => { if(m.status==='recognizing text') setMsg('Membaca scan (OCR)… '+Math.round(m.progress*100)+'%'); }});
    await tessWorker.setParameters({preserve_interword_spaces:'1'});
  }
  let out = '';
  for(const cv of canvases){ const r = await tessWorker.recognize(cv); out += r.data.text + '\n'; }
  return out;
}

// ---------- init ----------
document.getElementById('hdrLogo').src = logo();
T = blankTx();
DOCS.forEach(d => T.nums[d.k] = makeNum(d.k));
fillForm(); render();
hydrate();
