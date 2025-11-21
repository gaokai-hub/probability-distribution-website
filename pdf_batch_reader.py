#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
PDF文档批量阅读器
功能：读取指定目录下的所有PDF文档，并提取文本内容
"""

import os
import PyPDF2
import sys
from pathlib import Path

# 确保中文显示正常
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

def extract_text_from_pdf(pdf_path):
    """
    从单个PDF文件中提取文本内容
    
    Args:
        pdf_path: PDF文件路径
        
    Returns:
        str: 提取的文本内容
    """
    try:
        with open(pdf_path, 'rb') as file:
            # 创建PDF阅读器对象
            reader = PyPDF2.PdfReader(file)
            
            # 获取PDF页数
            num_pages = len(reader.pages)
            print(f"文件 {os.path.basename(pdf_path)} 包含 {num_pages} 页")
            
            # 提取所有页面的文本
            text_content = ""
            for page_num in range(num_pages):
                # 提取单页文本
                page = reader.pages[page_num]
                page_text = page.extract_text() or ""
                
                # 添加页码标记
                text_content += f"\n=== 第 {page_num + 1} 页 ===\n"
                text_content += page_text
            
            return text_content
    except Exception as e:
        print(f"读取文件 {pdf_path} 时出错: {str(e)}")
        return ""

def batch_read_pdfs(directory_path):
    """
    批量读取目录下的所有PDF文件
    
    Args:
        directory_path: 包含PDF文件的目录路径
    """
    # 验证目录是否存在
    if not os.path.isdir(directory_path):
        print(f"错误：目录 {directory_path} 不存在")
        return
    
    # 创建输出目录
    output_dir = os.path.join(directory_path, "pdf_outputs")
    os.makedirs(output_dir, exist_ok=True)
    
    # 统计信息
    total_files = 0
    processed_files = 0
    
    # 获取目录下所有PDF文件
    pdf_files = list(Path(directory_path).glob("*.pdf"))
    total_files = len(pdf_files)
    
    print(f"在目录 {directory_path} 中找到 {total_files} 个PDF文件\n")
    
    # 逐个处理PDF文件
    for pdf_file in pdf_files:
        pdf_path = str(pdf_file)
        filename = os.path.basename(pdf_path)
        print(f"正在处理文件: {filename}")
        
        # 提取文本
        text_content = extract_text_from_pdf(pdf_path)
        
        if text_content.strip():
            # 保存提取的文本到TXT文件
            output_filename = os.path.splitext(filename)[0] + ".txt"
            output_path = os.path.join(output_dir, output_filename)
            
            try:
                with open(output_path, 'w', encoding='utf-8') as output_file:
                    output_file.write(text_content)
                print(f"文本内容已保存到: {output_path}")
                processed_files += 1
            except Exception as e:
                print(f"保存文件 {output_filename} 时出错: {str(e)}")
        else:
            print(f"警告：无法从 {filename} 中提取有效文本\n")
        
        print("-" * 50)
    
    # 显示处理结果摘要
    print(f"\n处理完成！")
    print(f"总计找到: {total_files} 个PDF文件")
    print(f"成功处理: {processed_files} 个PDF文件")
    print(f"文本输出目录: {output_dir}")

def main():
    """
    主函数
    """
    # 默认目录路径
    default_directory = r"c:\Users\gk\Documents\玩\lecture"
    
    print("=" * 60)
    print("            PDF文档批量阅读器")
    print("=" * 60)
    print(f"将读取目录: {default_directory} 中的所有PDF文件")
    print("提取的文本内容将保存为TXT文件到pdf_outputs子目录中")
    print("=" * 60)
    
    # 检查PyPDF2库是否已安装
    try:
        import PyPDF2
        print("✓ PyPDF2库已安装")
    except ImportError:
        print("✗ 错误：未安装PyPDF2库")
        print("请运行以下命令安装：pip install PyPDF2")
        return
    
    # 开始处理
    try:
        batch_read_pdfs(default_directory)
    except KeyboardInterrupt:
        print("\n程序已被用户中断")
    except Exception as e:
        print(f"程序运行出错: {str(e)}")

if __name__ == "__main__":
    main()
    print("\n按任意键退出...")
    input()